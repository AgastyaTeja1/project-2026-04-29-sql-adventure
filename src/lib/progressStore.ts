import type { GameProgress, PuzzleProgress, ChapterProgress } from '../types'
import { CHAPTERS } from '../data/chapters'

const STORAGE_KEY = 'sql-adventure-progress'

function createInitialProgress(): GameProgress {
  const chapters: Record<string, ChapterProgress> = {}
  for (const chapter of CHAPTERS) {
    chapters[chapter.id] = {
      chapterId: chapter.id,
      unlocked: chapter.order === 1,
      completed: false,
      puzzleProgress: {},
    }
  }
  return {
    totalXP: 0,
    chapters,
    achievements: [],
    startedAt: new Date().toISOString(),
    lastPlayedAt: new Date().toISOString(),
  }
}

export function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialProgress()
    const parsed = JSON.parse(raw) as GameProgress
    // Merge in any new chapters from game updates
    for (const chapter of CHAPTERS) {
      if (!parsed.chapters[chapter.id]) {
        parsed.chapters[chapter.id] = {
          chapterId: chapter.id,
          unlocked: chapter.order === 1,
          completed: false,
          puzzleProgress: {},
        }
      }
    }
    return parsed
  } catch {
    return createInitialProgress()
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    progress.lastPlayedAt = new Date().toISOString()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage might be full or unavailable — silently fail
  }
}

export function markPuzzleSolved(
  progress: GameProgress,
  chapterId: string,
  puzzleId: string,
  xpReward: number,
  hintsUsed: number,
  timeSpentMs: number
): GameProgress {
  const updated = structuredClone(progress)
  const chapterProg = updated.chapters[chapterId]
  if (!chapterProg) return updated

  const existing = chapterProg.puzzleProgress[puzzleId]
  if (existing?.solved) return updated // already solved — don't re-award XP

  chapterProg.puzzleProgress[puzzleId] = {
    puzzleId,
    solved: true,
    attempts: (existing?.attempts ?? 0) + 1,
    hintsUsed,
    solvedAt: new Date().toISOString(),
    timeSpentMs,
  }

  updated.totalXP += xpReward

  // Check if chapter is now complete
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  if (chapter) {
    const solvedCount = chapter.puzzles.filter(
      (p) => chapterProg.puzzleProgress[p.id]?.solved
    ).length
    if (solvedCount === chapter.puzzles.length) {
      chapterProg.completed = true
    }
  }

  // Unlock next chapters based on total solved puzzles
  const totalSolved = countTotalSolved(updated)
  for (const chapter of CHAPTERS) {
    if (totalSolved >= chapter.unlockRequirement) {
      updated.chapters[chapter.id].unlocked = true
    }
  }

  return updated
}

export function recordAttempt(
  progress: GameProgress,
  chapterId: string,
  puzzleId: string
): GameProgress {
  const updated = structuredClone(progress)
  const chapterProg = updated.chapters[chapterId]
  if (!chapterProg) return updated

  const existing = chapterProg.puzzleProgress[puzzleId]
  if (existing?.solved) return updated

  chapterProg.puzzleProgress[puzzleId] = {
    puzzleId,
    solved: false,
    attempts: (existing?.attempts ?? 0) + 1,
    hintsUsed: existing?.hintsUsed ?? 0,
  }

  return updated
}

export function recordHintUsed(
  progress: GameProgress,
  chapterId: string,
  puzzleId: string
): GameProgress {
  const updated = structuredClone(progress)
  const chapterProg = updated.chapters[chapterId]
  if (!chapterProg) return updated

  const existing = chapterProg.puzzleProgress[puzzleId] ?? {
    puzzleId,
    solved: false,
    attempts: 0,
    hintsUsed: 0,
  }

  chapterProg.puzzleProgress[puzzleId] = {
    ...existing,
    hintsUsed: (existing.hintsUsed ?? 0) + 1,
  }

  return updated
}

export function addAchievement(progress: GameProgress, achievementId: string): GameProgress {
  if (progress.achievements.includes(achievementId)) return progress
  const updated = structuredClone(progress)
  updated.achievements.push(achievementId)
  return updated
}

export function countTotalSolved(progress: GameProgress): number {
  return Object.values(progress.chapters).reduce(
    (sum, ch) =>
      sum + Object.values(ch.puzzleProgress).filter((p: PuzzleProgress) => p.solved).length,
    0
  )
}

export function getPuzzleProgress(
  progress: GameProgress,
  chapterId: string,
  puzzleId: string
): PuzzleProgress | undefined {
  return progress.chapters[chapterId]?.puzzleProgress[puzzleId]
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY)
}
