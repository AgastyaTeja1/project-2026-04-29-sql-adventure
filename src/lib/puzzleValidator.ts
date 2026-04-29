import type { QueryResult, ValidationResult, SqlValue } from '../types'

function normalizeValue(v: SqlValue): string {
  if (v === null || v === undefined) return '__null__'
  const num = Number(v)
  if (!isNaN(num) && String(v).trim() !== '') {
    // Round to avoid floating point differences
    return String(Math.round(num * 1000) / 1000)
  }
  return String(v).trim().toLowerCase()
}

function serializeRow(row: Record<string, SqlValue>, columns?: string[]): string {
  const keys = columns ?? Object.keys(row)
  const entries = keys.map((k) => [k.toLowerCase(), normalizeValue(row[k] ?? null)])
  return JSON.stringify(entries)
}

function normalizeColumns(
  result: QueryResult
): { columns: string[]; rows: Record<string, SqlValue>[] } {
  const columns = result.columns.map((c) => c.toLowerCase())
  const rows = result.rows.map((row) =>
    Object.fromEntries(
      result.columns.map((col, i) => [col.toLowerCase(), row[col] ?? row[result.columns[i]] ?? null])
    )
  )
  return { columns, rows }
}

export function validateResults(
  userResult: QueryResult,
  expectedResult: QueryResult,
  isOrdered: boolean
): ValidationResult {
  if (userResult.rowCount === 0 && expectedResult.rowCount === 0) {
    return { passed: true, message: 'Correct! Your query returned the expected results.' }
  }

  if (userResult.rowCount !== expectedResult.rowCount) {
    const diff = userResult.rowCount - expectedResult.rowCount
    const direction = diff > 0 ? 'too many' : 'too few'
    return {
      passed: false,
      message: `Expected ${expectedResult.rowCount} rows, got ${userResult.rowCount} (${direction} rows).`,
      hint:
        diff > 0
          ? 'You may be missing a WHERE clause or LIMIT.'
          : 'You may be filtering too aggressively.',
    }
  }

  const user = normalizeColumns(userResult)
  const expected = normalizeColumns(expectedResult)

  if (user.columns.length !== expected.columns.length) {
    return {
      passed: false,
      message: `Expected ${expected.columns.length} columns, got ${user.columns.length}.`,
      hint: 'Check which columns you are selecting.',
    }
  }

  // Check column names (flexible order doesn't matter for unordered)
  const userColSet = new Set(user.columns)
  const expectedColSet = new Set(expected.columns)
  for (const col of expectedColSet) {
    if (!userColSet.has(col)) {
      return {
        passed: false,
        message: `Missing column: '${col}'. Check your column names and aliases.`,
        hint: `Use AS to rename columns. Expected: ${[...expectedColSet].join(', ')}`,
      }
    }
  }

  if (isOrdered) {
    // Compare rows in exact order using expected column ordering
    const cols = expected.columns
    for (let i = 0; i < expected.rows.length; i++) {
      const userSer = serializeRow(user.rows[i], cols)
      const expSer = serializeRow(expected.rows[i], cols)
      if (userSer !== expSer) {
        return {
          passed: false,
          message: `Row ${i + 1} doesn't match. Check your ORDER BY clause and values.`,
          hint: 'Make sure your results are sorted in the exact order specified.',
        }
      }
    }
  } else {
    // Order-independent comparison
    const cols = expected.columns
    const userSet = new Set(user.rows.map((r) => serializeRow(r, cols)))
    const expectedSet = new Set(expected.rows.map((r) => serializeRow(r, cols)))

    for (const row of expectedSet) {
      if (!userSet.has(row)) {
        return {
          passed: false,
          message: 'Some rows in the expected result are missing from your output.',
          hint: 'Check your WHERE conditions — you may be filtering out required rows.',
        }
      }
    }

    for (const row of userSet) {
      if (!expectedSet.has(row)) {
        return {
          passed: false,
          message: 'Your result contains rows that should not be included.',
          hint: 'Check your WHERE conditions — you may have extra rows.',
        }
      }
    }
  }

  return {
    passed: true,
    message: 'Correct! Your query returned the expected results.',
  }
}

export function detectSqlIssues(sql: string): string | null {
  const upper = sql.trim().toUpperCase()

  if (upper.startsWith('DROP') || upper.startsWith('DELETE') || upper.startsWith('TRUNCATE')) {
    return 'Destructive queries (DROP/DELETE/TRUNCATE) are not allowed in this puzzle.'
  }
  if (upper.startsWith('INSERT') || upper.startsWith('UPDATE') || upper.startsWith('CREATE')) {
    return 'Only SELECT queries are allowed for puzzle solutions.'
  }
  if (!upper.startsWith('SELECT') && !upper.startsWith('WITH')) {
    return 'Your query should start with SELECT or WITH.'
  }
  return null
}
