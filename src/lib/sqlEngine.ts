import type { QueryOutcome, SqlValue } from '../types'
import type { Database, SqlJsStatic } from 'sql.js'

let sqlModule: SqlJsStatic | null = null

async function getSqlModule(): Promise<SqlJsStatic> {
  if (sqlModule) return sqlModule
  const initSqlJs = (await import('sql.js')).default
  sqlModule = await initSqlJs({
    locateFile: (file: string) => `/${file}`,
  })
  return sqlModule
}

const dbCache = new Map<string, Database>()

export async function initDatabase(schemaId: string, schemaSql: string): Promise<void> {
  if (dbCache.has(schemaId)) return
  const SQL = await getSqlModule()
  const db = new SQL.Database()
  db.run(schemaSql)
  dbCache.set(schemaId, db)
}

export function closeDatabase(schemaId: string): void {
  const db = dbCache.get(schemaId)
  if (db) {
    db.close()
    dbCache.delete(schemaId)
  }
}

export function closeAllDatabases(): void {
  for (const [, db] of dbCache) {
    db.close()
  }
  dbCache.clear()
}

export async function runQuery(schemaId: string, sql: string): Promise<QueryOutcome> {
  const trimmed = sql.trim()
  if (!trimmed) {
    return {
      success: false,
      error: { message: 'Please enter a SQL query.', type: 'syntax' },
    }
  }

  const db = dbCache.get(schemaId)
  if (!db) {
    return {
      success: false,
      error: { message: 'Database not initialized. Please reload.', type: 'runtime' },
    }
  }

  const start = performance.now()
  try {
    const rawResults = db.exec(trimmed)
    const executionTime = performance.now() - start

    if (rawResults.length === 0) {
      return {
        success: true,
        result: { rows: [], columns: [], rowCount: 0, executionTime },
      }
    }

    const { columns, values } = rawResults[0]
    const rows = values.map((row) =>
      Object.fromEntries(columns.map((col: string, i: number) => [col, row[i] as SqlValue]))
    )

    return {
      success: true,
      result: { rows, columns, rowCount: rows.length, executionTime },
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown SQL error'
    const type = message.toLowerCase().includes('syntax') ? 'syntax' : 'runtime'
    return { success: false, error: { message, type } }
  }
}
