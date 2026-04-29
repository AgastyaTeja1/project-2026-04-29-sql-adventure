import { describe, it, expect } from 'vitest'
import { detectSqlIssues, validateResults } from '../src/lib/puzzleValidator'
import type { QueryResult } from '../src/types'

function makeResult(
  columns: string[],
  rows: Record<string, string | number | null>[]
): QueryResult {
  return { columns, rows, rowCount: rows.length, executionTime: 0 }
}

describe('numeric value normalization', () => {
  it('treats integer and float as equal when they represent the same number', () => {
    const result = validateResults(
      makeResult(['salary'], [{ salary: 185000 }]),
      makeResult(['salary'], [{ salary: 185000.0 }]),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('fails when numeric values differ', () => {
    const result = validateResults(
      makeResult(['salary'], [{ salary: 185000 }]),
      makeResult(['salary'], [{ salary: 186000 }]),
      false
    )
    expect(result.passed).toBe(false)
  })
})

describe('case insensitive string comparison', () => {
  it('treats "Alice" and "alice" as the same in unordered mode', () => {
    const result = validateResults(
      makeResult(['name'], [{ name: 'Alice' }]),
      makeResult(['name'], [{ name: 'alice' }]),
      false
    )
    expect(result.passed).toBe(true)
  })
})

describe('NULL handling', () => {
  it('matches null values correctly', () => {
    const result = validateResults(
      makeResult(['value'], [{ value: null }]),
      makeResult(['value'], [{ value: null }]),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('fails when null vs non-null', () => {
    const result = validateResults(
      makeResult(['value'], [{ value: null }]),
      makeResult(['value'], [{ value: 'something' }]),
      false
    )
    expect(result.passed).toBe(false)
  })
})

describe('multi-column rows', () => {
  it('correctly validates multi-column unordered results', () => {
    const result = validateResults(
      makeResult(['a', 'b', 'c'], [
        { a: 1, b: 'hello', c: null },
        { a: 2, b: 'world', c: 99 },
      ]),
      makeResult(['a', 'b', 'c'], [
        { a: 2, b: 'world', c: 99 },
        { a: 1, b: 'hello', c: null },
      ]),
      false
    )
    expect(result.passed).toBe(true)
  })
})

describe('detectSqlIssues edge cases', () => {
  it('handles empty string', () => {
    // Empty queries are handled elsewhere, but should not crash
    const result = detectSqlIssues('')
    expect(result).toContain('SELECT or WITH')
  })

  it('is case-insensitive for SQL keywords', () => {
    expect(detectSqlIssues('drop table employees')).toContain('not allowed')
    expect(detectSqlIssues('DELETE from employees')).toContain('not allowed')
    expect(detectSqlIssues('insert into foo values (1)')).toContain('Only SELECT')
  })

  it('allows complex SELECT with subqueries', () => {
    expect(
      detectSqlIssues(
        'SELECT * FROM (SELECT id FROM employees WHERE salary > 100000) sub'
      )
    ).toBeNull()
  })
})
