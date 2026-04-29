import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, AlertCircle, Clock, Table2 } from 'lucide-react'
import clsx from 'clsx'
import type { QueryResult, QueryError, ValidationResult } from '../types'

interface ResultTableProps {
  result: QueryResult | null
  error: QueryError | null
  validation: ValidationResult | null
  isRunning: boolean
}

function SkeletonRow({ cols }: { cols: number }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-2.5">
          <div className="h-3 bg-bg-surface2 rounded animate-pulse" />
        </td>
      ))}
    </tr>
  )
}

export function ResultTable({ result, error, validation, isRunning }: ResultTableProps) {
  if (isRunning) {
    return (
      <div className="rounded-xl border border-border bg-bg-surface overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-bg-surface2">
          <Clock size={14} className="text-secondary animate-pulse" />
          <span className="text-xs font-mono text-muted">Executing query...</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {Array.from({ length: 3 }).map((_, i) => (
                <th key={i} className="px-4 py-2.5 text-left">
                  <div className="h-3 w-16 bg-bg-surface2 rounded animate-pulse" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <SkeletonRow cols={3} />
            <SkeletonRow cols={3} />
            <SkeletonRow cols={3} />
          </tbody>
        </table>
      </div>
    )
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-error/30 bg-error/5 p-4"
      >
        <div className="flex items-start gap-3">
          <XCircle size={18} className="text-error shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-error mb-1">
              {error.type === 'syntax' ? 'Syntax Error' : 'Runtime Error'}
            </p>
            <p className="text-sm text-slate-300 font-mono leading-relaxed">{error.message}</p>
          </div>
        </div>
      </motion.div>
    )
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-bg-surface p-8 flex flex-col items-center gap-3 text-center">
        <Table2 size={32} className="text-border" />
        <p className="text-muted text-sm">Results will appear here after running your query.</p>
      </div>
    )
  }

  const maxRows = 50

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={result.rowCount + result.columns.join(',')}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2"
      >
        {validation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className={clsx(
              'flex items-start gap-3 p-3 rounded-xl border',
              validation.passed
                ? 'border-primary/30 bg-primary/5 text-primary'
                : 'border-error/30 bg-error/5 text-error'
            )}
          >
            {validation.passed ? (
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-sm font-semibold">{validation.message}</p>
              {validation.hint && (
                <p className="text-xs mt-1 text-muted">{validation.hint}</p>
              )}
            </div>
          </motion.div>
        )}

        <div className="rounded-xl border border-border bg-bg-surface overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-bg-surface2">
            <div className="flex items-center gap-2">
              <Table2 size={14} className="text-secondary" />
              <span className="text-xs font-mono text-muted">
                {result.rowCount} row{result.rowCount !== 1 ? 's' : ''} ·{' '}
                {result.columns.length} col{result.columns.length !== 1 ? 's' : ''}
              </span>
            </div>
            <span className="text-xs font-mono text-muted">
              {result.executionTime.toFixed(2)}ms
            </span>
          </div>

          {result.rowCount === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-muted font-mono">
              Query returned 0 rows
            </div>
          ) : (
            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-bg-surface2 z-10">
                  <tr>
                    {result.columns.map((col) => (
                      <th
                        key={col}
                        className="px-4 py-2.5 text-left text-xs font-mono font-semibold text-secondary uppercase tracking-wider border-b border-border whitespace-nowrap"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.slice(0, maxRows).map((row, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: Math.min(i * 0.02, 0.3) }}
                      className={clsx(
                        'border-b border-border/50 transition-colors',
                        'hover:bg-primary/5',
                        i % 2 === 0 ? 'bg-transparent' : 'bg-bg-surface2/30'
                      )}
                    >
                      {result.columns.map((col) => (
                        <td
                          key={col}
                          className="px-4 py-2.5 font-mono text-xs text-slate-300 whitespace-nowrap max-w-xs truncate"
                        >
                          {row[col] === null ? (
                            <span className="text-muted italic">NULL</span>
                          ) : typeof row[col] === 'number' ? (
                            <span className="text-secondary">{row[col]?.toLocaleString()}</span>
                          ) : (
                            String(row[col])
                          )}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                  {result.rowCount > maxRows && (
                    <tr>
                      <td
                        colSpan={result.columns.length}
                        className="px-4 py-2.5 text-center text-xs text-muted font-mono"
                      >
                        ... and {result.rowCount - maxRows} more rows
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
