import type { Achievement, GameProgress } from '../types'
import { countTotalSolved } from './progressStore'
import { CHAPTERS } from '../data/chapters'

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-query',
    title: 'First Query',
    description: 'Solve your very first puzzle',
    icon: '🔍',
    xpBonus: 0,
    condition: (p) => countTotalSolved(p) >= 1,
  },
  {
    id: 'chapter-1-complete',
    title: 'Rookie Detective',
    description: 'Complete all 10 puzzles in Chapter 1',
    icon: '🕵️',
    xpBonus: 100,
    condition: (p) => p.chapters['chapter-1']?.completed === true,
  },
  {
    id: 'chapter-2-complete',
    title: 'Data Sleuth',
    description: 'Complete all 10 puzzles in Chapter 2',
    icon: '🔗',
    xpBonus: 200,
    condition: (p) => p.chapters['chapter-2']?.completed === true,
  },
  {
    id: 'chapter-3-complete',
    title: 'SQL Master',
    description: 'Complete all 10 puzzles in Chapter 3',
    icon: '⚡',
    xpBonus: 500,
    condition: (p) => p.chapters['chapter-3']?.completed === true,
  },
  {
    id: 'halfway',
    title: 'Halfway There',
    description: 'Solve 15 puzzles',
    icon: '🎯',
    xpBonus: 150,
    condition: (p) => countTotalSolved(p) >= 15,
  },
  {
    id: 'speedster',
    title: 'Speed Coder',
    description: 'Solve a puzzle in under 30 seconds',
    icon: '⚡',
    xpBonus: 50,
    condition: (p) => {
      for (const chapter of Object.values(p.chapters)) {
        for (const puzzle of Object.values(chapter.puzzleProgress)) {
          if (puzzle.solved && puzzle.timeSpentMs !== undefined && puzzle.timeSpentMs < 30000) {
            return true
          }
        }
      }
      return false
    },
  },
  {
    id: 'no-hints',
    title: 'Pure Instinct',
    description: 'Solve 5 puzzles without using any hints',
    icon: '🧠',
    xpBonus: 75,
    condition: (p) => {
      let count = 0
      for (const chapter of Object.values(p.chapters)) {
        for (const puzzle of Object.values(chapter.puzzleProgress)) {
          if (puzzle.solved && puzzle.hintsUsed === 0) count++
        }
      }
      return count >= 5
    },
  },
  {
    id: 'persistent',
    title: 'Persistent Detective',
    description: 'Solve a puzzle after 5 or more wrong attempts',
    icon: '💪',
    xpBonus: 100,
    condition: (p) => {
      for (const chapter of Object.values(p.chapters)) {
        for (const puzzle of Object.values(chapter.puzzleProgress)) {
          if (puzzle.solved && puzzle.attempts >= 5) return true
        }
      }
      return false
    },
  },
  {
    id: 'case-closed',
    title: 'Case Closed',
    description: 'Complete all 30 puzzles and solve the mystery',
    icon: '🏆',
    xpBonus: 1000,
    condition: (p) => {
      return CHAPTERS.every((c) => p.chapters[c.id]?.completed === true)
    },
  },
]

export function checkNewAchievements(
  oldProgress: GameProgress,
  newProgress: GameProgress
): Achievement[] {
  const newlyUnlocked: Achievement[] = []
  for (const achievement of ACHIEVEMENTS) {
    const wasUnlocked = oldProgress.achievements.includes(achievement.id)
    const isUnlocked = achievement.condition(newProgress)
    if (!wasUnlocked && isUnlocked) {
      newlyUnlocked.push(achievement)
    }
  }
  return newlyUnlocked
}

export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id)
}

export function getUnlockedAchievements(progress: GameProgress): Achievement[] {
  return ACHIEVEMENTS.filter((a) => progress.achievements.includes(a.id))
}
