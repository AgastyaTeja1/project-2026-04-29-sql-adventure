import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Lock } from 'lucide-react'
import clsx from 'clsx'
import type { Chapter, GameProgress } from '../types'

interface PuzzleNavProps {
  chapter: Chapter
  activePuzzleOrder: number
  progress: GameProgress
  onSelectPuzzle: (order: number) => void
}

export function PuzzleNav({ chapter, activePuzzleOrder, progress, onSelectPuzzle }: PuzzleNavProps) {
  const chapterProg = progress.chapters[chapter.id]

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-mono text-muted uppercase tracking-wider mb-1">Progress</p>
      <div className="flex flex-col gap-1">
        {chapter.puzzles.map((puzzle) => {
          const puzzleProg = chapterProg?.puzzleProgress[puzzle.id]
          const isActive = puzzle.order === activePuzzleOrder
          const isSolved = puzzleProg?.solved

          return (
            <motion.button
              key={puzzle.id}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectPuzzle(puzzle.order)}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200',
                'border text-sm',
                isActive
                  ? 'border-primary/40 bg-primary/10 text-primary shadow-neon-green'
                  : isSolved
                  ? 'border-border/50 bg-bg-surface text-slate-400 hover:border-primary/20'
                  : 'border-border/30 bg-transparent text-muted hover:border-border'
              )}
            >
              <span className="shrink-0">
                {isSolved ? (
                  <CheckCircle2 size={14} className={isActive ? 'text-primary' : 'text-primary/60'} />
                ) : isActive ? (
                  <Circle size={14} className="text-primary" />
                ) : (
                  <Circle size={14} className="text-border" />
                )}
              </span>
              <span className="font-mono text-xs truncate">
                {puzzle.order}. {puzzle.title}
              </span>
              {isSolved && !isActive && (
                <span className="ml-auto shrink-0 text-xs font-mono text-primary/60">
                  ✓
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

interface GameHeaderProps {
  chapter: Chapter
  activePuzzleOrder: number
  totalXP: number
  onChapterSelect: () => void
}

export function GameHeader({
  chapter,
  activePuzzleOrder,
  totalXP,
  onChapterSelect,
}: GameHeaderProps) {
  return (
    <div className="border-b border-border bg-bg-surface/80 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onChapterSelect}
            className="text-muted hover:text-slate-300 text-sm font-mono transition-colors whitespace-nowrap"
          >
            ← Chapters
          </button>
          <span className="text-border">|</span>
          <span className="text-sm font-mono text-slate-300 truncate">
            <span className="text-muted">Ch.{chapter.order}</span> {chapter.title}
          </span>
          <span className="text-border hidden sm:inline">·</span>
          <span className="text-sm font-mono text-muted hidden sm:inline">
            Puzzle {activePuzzleOrder}/10
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Lock size={12} className="text-muted" />
          <span className="text-sm font-mono text-warning font-semibold">
            {totalXP.toLocaleString()} XP
          </span>
        </div>
      </div>
    </div>
  )
}
