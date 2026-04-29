import { describe, it, expect, beforeEach } from 'vitest'
import {
  loadProgress,
  saveProgress,
  markPuzzleSolved,
  recordAttempt,
  recordHintUsed,
  countTotalSolved,
  resetProgress,
} from '../src/lib/progressStore'
import type { GameProgress } from '../src/types'

beforeEach(() => {
  localStorage.clear()
})

describe('loadProgress', () => {
  it('returns initial progress when nothing is stored', () => {
    const progress = loadProgress()
    expect(progress.totalXP).toBe(0)
    expect(progress.achievements).toEqual([])
    expect(progress.chapters['chapter-1'].unlocked).toBe(true)
    expect(progress.chapters['chapter-2'].unlocked).toBe(false)
    expect(progress.chapters['chapter-3'].unlocked).toBe(false)
  })

  it('returns stored progress when available', () => {
    const initial = loadProgress()
    initial.totalXP = 999
    saveProgress(initial)
    const loaded = loadProgress()
    expect(loaded.totalXP).toBe(999)
  })

  it('returns fresh progress when stored JSON is invalid', () => {
    localStorage.setItem('sql-adventure-progress', 'invalid json')
    const progress = loadProgress()
    expect(progress.totalXP).toBe(0)
  })
})

describe('markPuzzleSolved', () => {
  it('awards XP for solving a puzzle', () => {
    const progress = loadProgress()
    const updated = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 0, 10000)
    expect(updated.totalXP).toBe(50)
  })

  it('marks puzzle as solved', () => {
    const progress = loadProgress()
    const updated = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 0, 10000)
    expect(updated.chapters['chapter-1'].puzzleProgress['c1p1'].solved).toBe(true)
  })

  it('does not award XP twice for the same puzzle', () => {
    const progress = loadProgress()
    const once = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 0, 10000)
    const twice = markPuzzleSolved(once, 'chapter-1', 'c1p1', 50, 0, 10000)
    expect(twice.totalXP).toBe(50)
  })

  it('stores hints used and time spent', () => {
    const progress = loadProgress()
    const updated = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 2, 25000)
    const pp = updated.chapters['chapter-1'].puzzleProgress['c1p1']
    expect(pp.hintsUsed).toBe(2)
    expect(pp.timeSpentMs).toBe(25000)
  })

  it('unlocks chapter 2 after 7 solved puzzles', () => {
    let progress = loadProgress()
    const puzzles = ['c1p1', 'c1p2', 'c1p3', 'c1p4', 'c1p5', 'c1p6', 'c1p7']
    for (const id of puzzles) {
      progress = markPuzzleSolved(progress, 'chapter-1', id, 50, 0, 5000)
    }
    expect(progress.chapters['chapter-2'].unlocked).toBe(true)
  })
})

describe('recordAttempt', () => {
  it('increments attempt count', () => {
    let progress = loadProgress()
    progress = recordAttempt(progress, 'chapter-1', 'c1p1')
    progress = recordAttempt(progress, 'chapter-1', 'c1p1')
    expect(progress.chapters['chapter-1'].puzzleProgress['c1p1'].attempts).toBe(2)
  })

  it('does not increment attempts for already-solved puzzle', () => {
    let progress = loadProgress()
    progress = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 0, 10000)
    progress = recordAttempt(progress, 'chapter-1', 'c1p1')
    // attempts from markPuzzleSolved = 1, recordAttempt on solved does nothing
    expect(progress.chapters['chapter-1'].puzzleProgress['c1p1'].attempts).toBe(1)
  })
})

describe('recordHintUsed', () => {
  it('increments hints used', () => {
    let progress = loadProgress()
    progress = recordHintUsed(progress, 'chapter-1', 'c1p1')
    progress = recordHintUsed(progress, 'chapter-1', 'c1p1')
    expect(progress.chapters['chapter-1'].puzzleProgress['c1p1'].hintsUsed).toBe(2)
  })
})

describe('countTotalSolved', () => {
  it('returns 0 for fresh progress', () => {
    const progress = loadProgress()
    expect(countTotalSolved(progress)).toBe(0)
  })

  it('counts solved puzzles across chapters', () => {
    let progress = loadProgress()
    progress = markPuzzleSolved(progress, 'chapter-1', 'c1p1', 50, 0, 5000)
    progress = markPuzzleSolved(progress, 'chapter-1', 'c1p2', 50, 0, 5000)
    expect(countTotalSolved(progress)).toBe(2)
  })
})

describe('resetProgress', () => {
  it('clears stored progress', () => {
    const progress = loadProgress()
    saveProgress({ ...progress, totalXP: 999 })
    resetProgress()
    const loaded = loadProgress()
    expect(loaded.totalXP).toBe(0)
  })
})
