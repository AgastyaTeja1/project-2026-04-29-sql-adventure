import { motion, AnimatePresence } from 'framer-motion'
import { Lightbulb, BookOpen, Code2, ChevronRight, Eye } from 'lucide-react'
import clsx from 'clsx'
import type { Puzzle, PuzzleProgress } from '../types'

interface PuzzleCardProps {
  puzzle: Puzzle
  progress: PuzzleProgress | undefined
  hintsShown: number
  onShowHint: () => void
  onShowSolution: () => void
}

const difficultyColors = {
  beginner: 'text-primary border-primary/30 bg-primary/5',
  intermediate: 'text-secondary border-secondary/30 bg-secondary/5',
  advanced: 'text-accent border-accent/30 bg-accent/5',
}

export function PuzzleCard({
  puzzle,
  progress,
  hintsShown,
  onShowHint,
  onShowSolution,
}: PuzzleCardProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div
        className={clsx(
          'rounded-xl p-5 border',
          'bg-gradient-to-br from-bg-surface to-bg',
          'backdrop-blur-md bg-white/5 border-white/10',
          'shadow-glass'
        )}
        style={{
          background: 'linear-gradient(135deg, rgba(16,16,28,0.95) 0%, rgba(8,8,16,0.95) 100%)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted">Puzzle {puzzle.order}/10</span>
            <ChevronRight size={12} className="text-muted" />
            <span
              className={clsx(
                'text-xs font-mono font-semibold px-2 py-0.5 rounded border',
                difficultyColors[puzzle.difficulty]
              )}
            >
              {puzzle.difficulty}
            </span>
          </div>
          <span className="text-xs font-mono text-warning">+{puzzle.xpReward} XP</span>
        </div>

        <h2 className="font-display text-xl font-bold text-slate-100 mb-3">{puzzle.title}</h2>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-bg/50 border border-border/50 mb-4">
          <BookOpen size={14} className="text-muted shrink-0 mt-0.5" />
          <p className="text-sm text-slate-300 leading-relaxed italic">{puzzle.narrative}</p>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <Code2 size={14} className="text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-slate-200 leading-relaxed font-medium">{puzzle.task}</p>
        </div>

        {/* SQL concepts */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {puzzle.sqlConcepts.map((concept) => (
            <span
              key={concept}
              className="text-xs font-mono px-2 py-0.5 rounded bg-bg-surface2 border border-border text-muted"
            >
              {concept}
            </span>
          ))}
        </div>
      </div>

      {/* Hints */}
      <div
        className="rounded-xl p-4 border border-border bg-bg-surface"
        style={{ backdropFilter: 'blur(8px)' }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Lightbulb size={14} className="text-warning" />
            <span className="text-xs font-mono font-semibold text-warning uppercase tracking-wider">
              Hints
            </span>
            <span className="text-xs text-muted font-mono">({hintsShown}/3 revealed)</span>
          </div>
          {hintsShown < 3 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onShowHint}
              className="text-xs font-mono text-warning hover:text-warning/80 transition-colors px-3 py-1 rounded border border-warning/30 hover:border-warning/50"
            >
              Reveal Hint
            </motion.button>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {([1, 2, 3] as const).map((level) => (
            <AnimatePresence key={level}>
              {hintsShown >= level ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-warning/5 border border-warning/20"
                >
                  <span className="text-xs font-mono text-warning shrink-0 font-bold">
                    #{level}
                  </span>
                  <p className="text-xs text-slate-300 font-mono leading-relaxed">
                    {puzzle.hints[level - 1].text}
                  </p>
                </motion.div>
              ) : (
                <div className="flex items-center gap-2 p-2.5 rounded-lg border border-border/50">
                  <span className="text-xs font-mono text-muted shrink-0">#{level}</span>
                  <div className="h-2.5 bg-bg-surface2 rounded w-full animate-pulse" />
                </div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Show solution button (only if already solved or after 3 hints) */}
        {(progress?.solved || hintsShown >= 3) && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onShowSolution}
            className="mt-3 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-error/30 bg-error/5 text-error text-xs font-mono hover:bg-error/10 transition-colors"
          >
            <Eye size={12} />
            {progress?.solved ? 'View Solution' : 'Reveal Solution'}
          </motion.button>
        )}
      </div>

      {/* Attempts info */}
      {progress && (
        <div className="flex items-center justify-between text-xs font-mono text-muted px-1">
          <span>Attempts: {progress.attempts}</span>
          {progress.solved && (
            <span className="text-primary flex items-center gap-1">
              ✓ Solved
            </span>
          )}
        </div>
      )}
    </div>
  )
}
