import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Chapter, GameProgress } from '../types'
import { SqlEditor } from './SqlEditor'
import { ResultTable } from './ResultTable'
import { PuzzleCard } from './PuzzleCard'
import { PuzzleNav, GameHeader } from './PuzzleNav'
import { SuccessModal } from './SuccessModal'
import { SolutionModal } from './SolutionModal'
import { useSqlEngine } from '../hooks/useSqlEngine'

interface GameViewProps {
  chapter: Chapter
  startPuzzleOrder: number
  progress: GameProgress
  onSolvePuzzle: (
    chapterId: string,
    puzzleId: string,
    xpReward: number,
    hintsUsed: number,
    timeSpentMs: number
  ) => void
  onRecordAttempt: (chapterId: string, puzzleId: string) => void
  onUseHint: (chapterId: string, puzzleId: string) => void
  onChapterSelect: () => void
}

export function GameView({
  chapter,
  startPuzzleOrder,
  progress,
  onSolvePuzzle,
  onRecordAttempt,
  onUseHint,
  onChapterSelect,
}: GameViewProps) {
  const [activePuzzleOrder, setActivePuzzleOrder] = useState(startPuzzleOrder)
  const [currentQuery, setCurrentQuery] = useState('')
  const [hintsShown, setHintsShown] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  const puzzle = chapter.puzzles.find((p) => p.order === activePuzzleOrder)!
  const puzzleProgress = progress.chapters[chapter.id]?.puzzleProgress[puzzle.id]
  const isLastPuzzle = activePuzzleOrder === chapter.puzzles.length

  const { isInitializing, initError, isRunning, lastResult, lastError, validation, executeQuery, resetState } =
    useSqlEngine({
      schemaId: chapter.id,
      schemaSql: chapter.schemaSetup,
      canonicalSolution: puzzle.canonicalSolution,
      isOrdered: puzzle.isOrdered,
    })

  const handleRun = useCallback(async () => {
    if (!currentQuery.trim()) return
    onRecordAttempt(chapter.id, puzzle.id)
    const { passed, timeSpentMs } = await executeQuery(currentQuery)
    if (passed && !puzzleProgress?.solved) {
      onSolvePuzzle(chapter.id, puzzle.id, puzzle.xpReward, hintsShown, timeSpentMs)
      setShowSuccess(true)
    }
  }, [
    currentQuery,
    chapter.id,
    puzzle.id,
    puzzle.xpReward,
    puzzle.canonicalSolution,
    hintsShown,
    executeQuery,
    onRecordAttempt,
    onSolvePuzzle,
    puzzleProgress?.solved,
  ])

  const handleShowHint = useCallback(() => {
    if (hintsShown >= 3) return
    setHintsShown((h) => h + 1)
    onUseHint(chapter.id, puzzle.id)
  }, [hintsShown, chapter.id, puzzle.id, onUseHint])

  const handleSelectPuzzle = useCallback(
    (order: number) => {
      setActivePuzzleOrder(order)
      setCurrentQuery('')
      setHintsShown(0)
      setShowSuccess(false)
      setShowSolution(false)
      resetState()
    },
    [resetState]
  )

  const handleNext = useCallback(() => {
    setShowSuccess(false)
    if (!isLastPuzzle) {
      handleSelectPuzzle(activePuzzleOrder + 1)
    }
  }, [isLastPuzzle, activePuzzleOrder, handleSelectPuzzle])

  if (initError) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-6">
        <div className="max-w-md text-center">
          <p className="text-error font-mono mb-4">Database initialization failed:</p>
          <p className="text-muted font-mono text-sm">{initError}</p>
          <button
            onClick={onChapterSelect}
            className="mt-6 px-4 py-2 border border-border rounded-lg text-muted font-mono hover:text-slate-300"
          >
            ← Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <GameHeader
        chapter={chapter}
        activePuzzleOrder={activePuzzleOrder}
        totalXP={progress.totalXP}
        onChapterSelect={onChapterSelect}
      />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Left sidebar: puzzle list */}
        <aside className="lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:overflow-y-auto scrollbar-thin">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 rounded-2xl border border-border bg-bg-surface"
            >
              <div className="mb-4 pb-4 border-b border-border">
                <p className="text-xs font-mono text-muted uppercase tracking-wider mb-1">
                  Chapter {chapter.order}
                </p>
                <h2 className="font-display text-base font-bold text-slate-100">{chapter.title}</h2>
              </div>
              <PuzzleNav
                chapter={chapter}
                activePuzzleOrder={activePuzzleOrder}
                progress={progress}
                onSelectPuzzle={handleSelectPuzzle}
              />
            </motion.div>
          </AnimatePresence>
        </aside>

        {/* Main content */}
        <main className="flex flex-col gap-6 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={puzzle.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6"
            >
              {/* Editor + Results */}
              <div className="flex flex-col gap-4 min-w-0">
                <SqlEditor
                  value={currentQuery}
                  onChange={setCurrentQuery}
                  onRun={handleRun}
                  isRunning={isRunning}
                  isInitializing={isInitializing}
                />
                <ResultTable
                  result={lastResult}
                  error={lastError}
                  validation={validation}
                  isRunning={isRunning}
                />
              </div>

              {/* Puzzle card + hints */}
              <div className="flex flex-col gap-4">
                <PuzzleCard
                  puzzle={puzzle}
                  progress={puzzleProgress}
                  hintsShown={hintsShown}
                  onShowHint={handleShowHint}
                  onShowSolution={() => setShowSolution(true)}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {showSuccess && (
        <SuccessModal
          puzzle={puzzle}
          isLastPuzzle={isLastPuzzle}
          onNext={handleNext}
          onChapterSelect={onChapterSelect}
        />
      )}

      {showSolution && (
        <SolutionModal
          puzzle={puzzle}
          onClose={() => setShowSolution(false)}
          onApply={(q) => setCurrentQuery(q)}
        />
      )}
    </div>
  )
}
