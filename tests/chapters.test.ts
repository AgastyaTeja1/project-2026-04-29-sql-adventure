import { describe, it, expect } from 'vitest'
import { CHAPTERS, TOTAL_PUZZLES, TOTAL_XP, getChapter, getChapterByOrder } from '../src/data/chapters'

describe('CHAPTERS data', () => {
  it('has exactly 3 chapters', () => {
    expect(CHAPTERS).toHaveLength(3)
  })

  it('all chapters have required fields', () => {
    for (const chapter of CHAPTERS) {
      expect(chapter.id).toBeTruthy()
      expect(chapter.title).toBeTruthy()
      expect(chapter.subtitle).toBeTruthy()
      expect(chapter.description).toBeTruthy()
      expect(chapter.schemaSetup).toBeTruthy()
      expect(Array.isArray(chapter.puzzles)).toBe(true)
      expect(chapter.puzzles.length).toBe(10)
      expect(typeof chapter.order).toBe('number')
      expect(typeof chapter.unlockRequirement).toBe('number')
    }
  })

  it('chapters are ordered 1, 2, 3', () => {
    const orders = CHAPTERS.map((c) => c.order)
    expect(orders).toEqual([1, 2, 3])
  })

  it('all puzzles have required fields', () => {
    for (const chapter of CHAPTERS) {
      for (const puzzle of chapter.puzzles) {
        expect(puzzle.id).toBeTruthy()
        expect(puzzle.chapterId).toBe(chapter.id)
        expect(puzzle.title).toBeTruthy()
        expect(puzzle.task).toBeTruthy()
        expect(puzzle.canonicalSolution).toBeTruthy()
        expect(typeof puzzle.isOrdered).toBe('boolean')
        expect(typeof puzzle.xpReward).toBe('number')
        expect(puzzle.xpReward).toBeGreaterThan(0)
        expect(puzzle.hints).toHaveLength(3)
        expect(['beginner', 'intermediate', 'advanced']).toContain(puzzle.difficulty)
      }
    }
  })

  it('all puzzle IDs are unique across chapters', () => {
    const ids = CHAPTERS.flatMap((c) => c.puzzles.map((p) => p.id))
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })

  it('puzzle orders within each chapter are 1-10', () => {
    for (const chapter of CHAPTERS) {
      const orders = chapter.puzzles.map((p) => p.order).sort((a, b) => a - b)
      expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    }
  })

  it('canonical solutions are non-empty strings starting with SELECT or WITH', () => {
    for (const chapter of CHAPTERS) {
      for (const puzzle of chapter.puzzles) {
        const trimmed = puzzle.canonicalSolution.trim().toUpperCase()
        const isValid = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH')
        expect(isValid).toBe(true)
      }
    }
  })

  it('all hints have level 1, 2, 3', () => {
    for (const chapter of CHAPTERS) {
      for (const puzzle of chapter.puzzles) {
        expect(puzzle.hints[0].level).toBe(1)
        expect(puzzle.hints[1].level).toBe(2)
        expect(puzzle.hints[2].level).toBe(3)
      }
    }
  })

  it('TOTAL_PUZZLES equals 30', () => {
    expect(TOTAL_PUZZLES).toBe(30)
  })

  it('TOTAL_XP is a positive number', () => {
    expect(TOTAL_XP).toBeGreaterThan(0)
  })
})

describe('getChapter', () => {
  it('returns a chapter by ID', () => {
    const chapter = getChapter('chapter-1')
    expect(chapter).toBeDefined()
    expect(chapter?.title).toBeTruthy()
  })

  it('returns undefined for unknown ID', () => {
    expect(getChapter('unknown')).toBeUndefined()
  })
})

describe('getChapterByOrder', () => {
  it('returns chapter 1 for order 1', () => {
    const chapter = getChapterByOrder(1)
    expect(chapter?.order).toBe(1)
  })

  it('returns undefined for order 99', () => {
    expect(getChapterByOrder(99)).toBeUndefined()
  })
})
