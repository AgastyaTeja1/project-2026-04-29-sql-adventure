import { describe, it, expect } from 'vitest'
import { validateResults, detectSqlIssues } from '../src/lib/puzzleValidator'
import type { QueryResult } from '../src/types'

function makeResult(columns: string[], rows: Record<string, unknown>[]): QueryResult {
  return {
    columns,
    rows: rows as QueryResult['rows'],
    rowCount: rows.length,
    executionTime: 1,
  }
}

describe('validateResults', () => {
  it('passes when results match (unordered)', () => {
    const result = validateResults(
      makeResult(['name', 'salary'], [
        { name: 'Alice', salary: 185000 },
        { name: 'Bob', salary: 145000 },
      ]),
      makeResult(['name', 'salary'], [
        { name: 'Bob', salary: 145000 },
        { name: 'Alice', salary: 185000 },
      ]),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('fails when row count differs', () => {
    const result = validateResults(
      makeResult(['name'], [{ name: 'Alice' }]),
      makeResult(['name'], [{ name: 'Alice' }, { name: 'Bob' }]),
      false
    )
    expect(result.passed).toBe(false)
    expect(result.message).toContain('Expected 2 rows')
  })

  it('passes ordered comparison when rows are in correct order', () => {
    const result = validateResults(
      makeResult(['name', 'salary'], [
        { name: 'Jack', salary: 320000 },
        { name: 'Paul', salary: 275000 },
      ]),
      makeResult(['name', 'salary'], [
        { name: 'Jack', salary: 320000 },
        { name: 'Paul', salary: 275000 },
      ]),
      true
    )
    expect(result.passed).toBe(true)
  })

  it('fails ordered comparison when rows are in wrong order', () => {
    const result = validateResults(
      makeResult(['name', 'salary'], [
        { name: 'Paul', salary: 275000 },
        { name: 'Jack', salary: 320000 },
      ]),
      makeResult(['name', 'salary'], [
        { name: 'Jack', salary: 320000 },
        { name: 'Paul', salary: 275000 },
      ]),
      true
    )
    expect(result.passed).toBe(false)
    expect(result.message).toContain('Row 1')
  })

  it('passes with empty result sets', () => {
    const result = validateResults(
      makeResult(['name'], []),
      makeResult(['name'], []),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('fails when column count differs', () => {
    const result = validateResults(
      makeResult(['name'], [{ name: 'Alice' }]),
      makeResult(['name', 'salary'], [{ name: 'Alice', salary: 185000 }]),
      false
    )
    expect(result.passed).toBe(false)
    expect(result.message).toContain('column')
  })

  it('handles NULL values correctly', () => {
    const result = validateResults(
      makeResult(['name', 'dept'], [{ name: 'Alice', dept: null }]),
      makeResult(['name', 'dept'], [{ name: 'Alice', dept: null }]),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('is case-insensitive for column names', () => {
    const result = validateResults(
      makeResult(['NAME', 'SALARY'], [{ NAME: 'Alice', SALARY: 185000 }]),
      makeResult(['name', 'salary'], [{ name: 'Alice', salary: 185000 }]),
      false
    )
    expect(result.passed).toBe(true)
  })

  it('fails when user result has extra rows', () => {
    const result = validateResults(
      makeResult(['name'], [{ name: 'Alice' }, { name: 'Bob' }, { name: 'Eve' }]),
      makeResult(['name'], [{ name: 'Alice' }, { name: 'Bob' }]),
      false
    )
    expect(result.passed).toBe(false)
  })

  it('fails when missing expected column', () => {
    const result = validateResults(
      makeResult(['name'], [{ name: 'Alice' }]),
      makeResult(['name', 'salary'], [{ name: 'Alice', salary: 185000 }]),
      false
    )
    expect(result.passed).toBe(false)
  })
})

describe('detectSqlIssues', () => {
  it('allows SELECT queries', () => {
    expect(detectSqlIssues('SELECT * FROM employees')).toBeNull()
  })

  it('allows WITH (CTE) queries', () => {
    expect(detectSqlIssues('WITH cte AS (SELECT 1) SELECT * FROM cte')).toBeNull()
  })

  it('blocks DROP queries', () => {
    expect(detectSqlIssues('DROP TABLE employees')).toContain('not allowed')
  })

  it('blocks DELETE queries', () => {
    expect(detectSqlIssues('DELETE FROM employees')).toContain('not allowed')
  })

  it('blocks INSERT queries', () => {
    expect(detectSqlIssues('INSERT INTO employees VALUES (1)')).toContain('Only SELECT')
  })

  it('blocks UPDATE queries', () => {
    expect(detectSqlIssues('UPDATE employees SET name = "x"')).toContain('Only SELECT')
  })

  it('warns about non-SELECT start', () => {
    expect(detectSqlIssues('EXPLAIN SELECT * FROM employees')).toContain('SELECT or WITH')
  })
})
