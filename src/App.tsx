import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { View, Chapter } from './types'
import { HomeScreen } from './components/HomeScreen'
import { ChapterSelect } from './components/ChapterSelect'
import { GameView } from './components/GameView'
import { AchievementToastContainer } from './components/AchievementToast'
import { useProgress } from './hooks/useProgress'
import { resetProgress } from './lib/progressStore'

export default function App() {
  const [view, setView] = useState<View>('home')
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null)
  const [startPuzzleOrder, setStartPuzzleOrder] = useState(1)

  const {
    progress,
    newAchievements,
    solvePuzzle,
    recordPuzzleAttempt,
    useHint,
    dismissAchievement,
  } = useProgress()

  const handlePlay = useCallback(() => {
    setView('chapter-select')
  }, [])

  const handleSelectChapter = useCallback(
    (chapter: Chapter) => {
      const chapterProg = progress.chapters[chapter.id]
      // Resume from first unsolved puzzle
      const firstUnsolved = chapter.puzzles.find(
        (p) => !chapterProg?.puzzleProgress[p.id]?.solved
      )
      setStartPuzzleOrder(firstUnsolved?.order ?? 1)
      setActiveChapter(chapter)
      setView('game')
    },
    [progress]
  )

  const handleChapterSelect = useCallback(() => {
    setView('chapter-select')
    setActiveChapter(null)
  }, [])

  const handleHome = useCallback(() => {
    setView('home')
    setActiveChapter(null)
  }, [])

  const handleReset = useCallback(() => {
    if (
      window.confirm(
        'Reset ALL progress? This will clear all solved puzzles, XP, and achievements.'
      )
    ) {
      resetProgress()
      window.location.reload()
    }
  }, [])

  // Auto-advance to next unlocked chapter after chapter completion
  const handleSolvePuzzle = useCallback(
    (
      chapterId: string,
      puzzleId: string,
      xpReward: number,
      hintsUsed: number,
      timeSpentMs: number
    ) => {
      solvePuzzle(chapterId, puzzleId, xpReward, hintsUsed, timeSpentMs)
    },
    [solvePuzzle]
  )

  return (
    <div className="min-h-screen bg-bg text-slate-200">
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomeScreen progress={progress} onPlay={handlePlay} onReset={handleReset} />
          </motion.div>
        )}

        {view === 'chapter-select' && (
          <motion.div
            key="chapter-select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ChapterSelect
              progress={progress}
              onSelectChapter={handleSelectChapter}
              onBack={handleHome}
            />
          </motion.div>
        )}

        {view === 'game' && activeChapter && (
          <motion.div
            key={`game-${activeChapter.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GameView
              chapter={activeChapter}
              startPuzzleOrder={startPuzzleOrder}
              progress={progress}
              onSolvePuzzle={handleSolvePuzzle}
              onRecordAttempt={recordPuzzleAttempt}
              onUseHint={useHint}
              onChapterSelect={handleChapterSelect}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AchievementToastContainer
        achievements={newAchievements}
        onDismiss={dismissAchievement}
      />
    </div>
  )
}
