import { useState, useEffect, useCallback, useRef } from 'react'
import type { QueryResult, QueryError, ValidationResult } from '../types'
import { initDatabase, runQuery } from '../lib/sqlEngine'
import { validateResults, detectSqlIssues } from '../lib/puzzleValidator'

interface UseSqlEngineOptions {
  schemaId: string
  schemaSql: string
  canonicalSolution: string
  isOrdered: boolean
}

export function useSqlEngine({
  schemaId,
  schemaSql,
  canonicalSolution,
  isOrdered,
}: UseSqlEngineOptions) {
  const [isInitializing, setIsInitializing] = useState(true)
  const [initError, setInitError] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [lastResult, setLastResult] = useState<QueryResult | null>(null)
  const [lastError, setLastError] = useState<QueryError | null>(null)
  const [validation, setValidation] = useState<ValidationResult | null>(null)
  const startTimeRef = useRef<number>(0)
  const [timeSpent, setTimeSpent] = useState(0)

  useEffect(() => {
    setIsInitializing(true)
    setInitError(null)
    startTimeRef.current = Date.now()

    initDatabase(schemaId, schemaSql)
      .then(() => setIsInitializing(false))
      .catch((err) => {
        setInitError(err instanceof Error ? err.message : 'Failed to initialize database')
        setIsInitializing(false)
      })
  }, [schemaId, schemaSql])

  const executeQuery = useCallback(
    async (sql: string): Promise<{ passed: boolean; timeSpentMs: number }> => {
      const issue = detectSqlIssues(sql)
      if (issue) {
        setLastError({ message: issue, type: 'syntax' })
        setLastResult(null)
        setValidation(null)
        return { passed: false, timeSpentMs: 0 }
      }

      setIsRunning(true)
      setLastError(null)

      const elapsed = Date.now() - startTimeRef.current
      setTimeSpent(elapsed)

      const [userOutcome, expectedOutcome] = await Promise.all([
        runQuery(schemaId, sql),
        runQuery(schemaId, canonicalSolution),
      ])

      setIsRunning(false)

      if (!userOutcome.success) {
        setLastError(userOutcome.error)
        setLastResult(null)
        setValidation(null)
        return { passed: false, timeSpentMs: elapsed }
      }

      setLastResult(userOutcome.result)

      if (!expectedOutcome.success) {
        setValidation({ passed: false, message: 'Internal error validating solution.' })
        return { passed: false, timeSpentMs: elapsed }
      }

      const result = validateResults(userOutcome.result, expectedOutcome.result, isOrdered)
      setValidation(result)

      return { passed: result.passed, timeSpentMs: elapsed }
    },
    [schemaId, canonicalSolution, isOrdered]
  )

  const resetState = useCallback(() => {
    setLastResult(null)
    setLastError(null)
    setValidation(null)
    startTimeRef.current = Date.now()
    setTimeSpent(0)
  }, [])

  return {
    isInitializing,
    initError,
    isRunning,
    lastResult,
    lastError,
    validation,
    timeSpent,
    executeQuery,
    resetState,
  }
}
