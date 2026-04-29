export type SqlValue = string | number | null

export type Row = Record<string, SqlValue>

export interface QueryResult {
  rows: Row[]
  columns: string[]
  rowCount: number
  executionTime: number
}

export interface QueryError {
  message: string
  type: 'syntax' | 'runtime' | 'timeout'
}

export type QueryOutcome =
  | { success: true; result: QueryResult }
  | { success: false; error: QueryError }

export interface ValidationResult {
  passed: boolean
  message: string
  hint?: string
}

// ─── Puzzle Types ───────────────────────────────────────────────────

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced'

export interface Hint {
  level: 1 | 2 | 3
  text: string
}

export interface Puzzle {
  id: string
  chapterId: string
  order: number
  title: string
  narrative: string
  task: string
  canonicalSolution: string
  isOrdered: boolean
  difficulty: DifficultyLevel
  hints: [Hint, Hint, Hint]
  successMessage: string
  xpReward: number
  sqlConcepts: string[]
}

export interface Chapter {
  id: string
  order: number
  title: string
  subtitle: string
  description: string
  storyArc: string
  schemaSetup: string
  puzzles: Puzzle[]
  unlockRequirement: number
}

// ─── Progress Types ──────────────────────────────────────────────────

export interface PuzzleProgress {
  puzzleId: string
  solved: boolean
  attempts: number
  hintsUsed: number
  solvedAt?: string
  timeSpentMs?: number
}

export interface ChapterProgress {
  chapterId: string
  unlocked: boolean
  completed: boolean
  puzzleProgress: Record<string, PuzzleProgress>
}

export interface GameProgress {
  totalXP: number
  chapters: Record<string, ChapterProgress>
  achievements: string[]
  startedAt: string
  lastPlayedAt: string
}

// ─── Achievement Types ───────────────────────────────────────────────

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  xpBonus: number
  condition: (progress: GameProgress) => boolean
}

// ─── UI State Types ──────────────────────────────────────────────────

export type View = 'home' | 'chapter-select' | 'game' | 'victory'

export interface GameState {
  view: View
  activeChapterId: string | null
  activePuzzleOrder: number
  hintsShown: number
  currentQuery: string
  lastResult: QueryResult | null
  lastError: QueryError | null
  validation: ValidationResult | null
  isRunning: boolean
  showSuccess: boolean
}
