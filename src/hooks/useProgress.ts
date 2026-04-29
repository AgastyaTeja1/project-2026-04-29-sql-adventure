import { useState, useCallback } from 'react'
import type { GameProgress, Achievement } from '../types'
import {
  loadProgress,
  saveProgress,
  markPuzzleSolved,
  recordAttempt,
  recordHintUsed,
  addAchievement,
} from '../lib/progressStore'
import { checkNewAchievements } from '../lib/achievements'

export function useProgress() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress())
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([])

  const updateProgress = useCallback((updater: (p: GameProgress) => GameProgress) => {
    setProgress((prev) => {
      const next = updater(prev)
      const unlocked = checkNewAchievements(prev, next)
      let final = next
      for (const ach of unlocked) {
        final = addAchievement(final, ach.id)
      }
      saveProgress(final)
      if (unlocked.length > 0) {
        setNewAchievements((prev) => [...prev, ...unlocked])
      }
      return final
    })
  }, [])

  const solvePuzzle = useCallback(
    (
      chapterId: string,
      puzzleId: string,
      xpReward: number,
      hintsUsed: number,
      timeSpentMs: number
    ) => {
      updateProgress((p) =>
        markPuzzleSolved(p, chapterId, puzzleId, xpReward, hintsUsed, timeSpentMs)
      )
    },
    [updateProgress]
  )

  const recordPuzzleAttempt = useCallback(
    (chapterId: string, puzzleId: string) => {
      updateProgress((p) => recordAttempt(p, chapterId, puzzleId))
    },
    [updateProgress]
  )

  const useHint = useCallback(
    (chapterId: string, puzzleId: string) => {
      updateProgress((p) => recordHintUsed(p, chapterId, puzzleId))
    },
    [updateProgress]
  )

  const dismissAchievement = useCallback((achievementId: string) => {
    setNewAchievements((prev) => prev.filter((a) => a.id !== achievementId))
  }, [])

  return {
    progress,
    newAchievements,
    solvePuzzle,
    recordPuzzleAttempt,
    useHint,
    dismissAchievement,
  }
}
