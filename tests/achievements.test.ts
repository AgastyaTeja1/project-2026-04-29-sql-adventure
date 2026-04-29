import { describe, it, expect, beforeEach } from 'vitest'
import { checkNewAchievements, ACHIEVEMENTS, getUnlockedAchievements } from '../src/lib/achievements'
import { loadProgress, markPuzzleSolved, addAchievement } from '../src/lib/progressStore'
import type { GameProgress } from '../src/types'

beforeEach(() => {
  localStorage.clear()
})

function solveNPuzzles(n: number): GameProgress {
  let progress = loadProgress()
  const allPuzzleIds = [
    ...Array.from({ length: 10 }, (_, i) => ['chapter-1', `c1p${i + 1}`, 75] as const),
    ...Array.from({ length: 10 }, (_, i) => ['chapter-2', `c2p${i + 1}`, 150] as const),
    ...Array.from({ length: 10 }, (_, i) => ['chapter-3', `c3p${i + 1}`, 300] as const),
  ]
  for (let i = 0; i < Math.min(n, allPuzzleIds.length); i++) {
    const [chapterId, puzzleId, xp] = allPuzzleIds[i]
    progress = markPuzzleSolved(progress, chapterId, puzzleId, xp, 0, 5000)
  }
  return progress
}

describe('checkNewAchievements', () => {
  it('returns first-query achievement after solving 1 puzzle', () => {
    const before = loadProgress()
    const after = solveNPuzzles(1)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).toContain('first-query')
  })

  it('returns chapter-1-complete after solving all 10 chapter 1 puzzles', () => {
    const before = solveNPuzzles(5)
    const after = solveNPuzzles(10)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).toContain('chapter-1-complete')
  })

  it('returns halfway achievement after solving 15 puzzles', () => {
    const before = solveNPuzzles(14)
    const after = solveNPuzzles(15)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).toContain('halfway')
  })

  it('does not return already-unlocked achievements', () => {
    let before = solveNPuzzles(1)
    before = addAchievement(before, 'first-query')
    const after = solveNPuzzles(2)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).not.toContain('first-query')
  })

  it('returns speedster achievement for fast solve', () => {
    const before = loadProgress()
    let after = loadProgress()
    // Manually create a fast solve (< 30 seconds = 30000ms)
    after = markPuzzleSolved(after, 'chapter-1', 'c1p1', 50, 0, 15000)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).toContain('speedster')
  })

  it('does not return speedster for slow solve', () => {
    const before = loadProgress()
    let after = loadProgress()
    after = markPuzzleSolved(after, 'chapter-1', 'c1p1', 50, 0, 60000)
    const unlocked = checkNewAchievements(before, after)
    const ids = unlocked.map((a) => a.id)
    expect(ids).not.toContain('speedster')
  })
})

describe('getUnlockedAchievements', () => {
  it('returns empty array for fresh progress', () => {
    const progress = loadProgress()
    expect(getUnlockedAchievements(progress)).toEqual([])
  })

  it('returns unlocked achievements by ID', () => {
    let progress = loadProgress()
    progress = addAchievement(progress, 'first-query')
    progress = addAchievement(progress, 'speedster')
    const unlocked = getUnlockedAchievements(progress)
    expect(unlocked).toHaveLength(2)
    expect(unlocked.map((a) => a.id)).toContain('first-query')
    expect(unlocked.map((a) => a.id)).toContain('speedster')
  })
})

describe('ACHIEVEMENTS list', () => {
  it('has 9 achievements defined', () => {
    expect(ACHIEVEMENTS).toHaveLength(9)
  })

  it('all achievements have required fields', () => {
    for (const ach of ACHIEVEMENTS) {
      expect(ach.id).toBeTruthy()
      expect(ach.title).toBeTruthy()
      expect(ach.description).toBeTruthy()
      expect(ach.icon).toBeTruthy()
      expect(typeof ach.xpBonus).toBe('number')
      expect(typeof ach.condition).toBe('function')
    }
  })

  it('all achievement IDs are unique', () => {
    const ids = ACHIEVEMENTS.map((a) => a.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })
})
