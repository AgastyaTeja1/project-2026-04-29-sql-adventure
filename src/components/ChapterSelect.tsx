import { motion } from 'framer-motion'
import { Lock, CheckCircle2, ChevronRight, Star, BookOpen } from 'lucide-react'
import clsx from 'clsx'
import type { Chapter, GameProgress } from '../types'
import { CHAPTERS } from '../data/chapters'

interface ChapterSelectProps {
  progress: GameProgress
  onSelectChapter: (chapter: Chapter) => void
  onBack: () => void
}

const chapterColors = [
  { border: 'border-primary/40', glow: 'shadow-neon-green', badge: 'bg-primary/10 text-primary' },
  { border: 'border-secondary/40', glow: 'shadow-neon-cyan', badge: 'bg-secondary/10 text-secondary' },
  { border: 'border-accent/40', glow: 'shadow-neon-pink', badge: 'bg-accent/10 text-accent' },
]

export function ChapterSelect({ progress, onSelectChapter, onBack }: ChapterSelectProps) {
  return (
    <div className="min-h-screen bg-bg bg-grid-pattern bg-grid">
      {/* Header */}
      <div className="border-b border-border bg-bg-surface/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-muted hover:text-slate-300 text-sm font-mono transition-colors flex items-center gap-1"
          >
            ← Back
          </button>
          <div className="flex items-center gap-3">
            <Star size={14} className="text-warning" />
            <span className="text-sm font-mono text-warning font-semibold">
              {progress.totalXP.toLocaleString()} XP
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Mission
            </span>
          </h1>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Each chapter unlocks new evidence and SQL techniques. Complete them in order.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {CHAPTERS.map((chapter, idx) => {
            const chapterProg = progress.chapters[chapter.id]
            const isUnlocked = chapterProg?.unlocked
            const isCompleted = chapterProg?.completed
            const solvedCount = Object.values(chapterProg?.puzzleProgress ?? {}).filter(
              (p) => p.solved
            ).length
            const colors = chapterColors[idx]

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={isUnlocked ? { scale: 1.03, y: -4 } : {}}
                onClick={() => isUnlocked && onSelectChapter(chapter)}
                className={clsx(
                  'relative rounded-2xl border p-6 flex flex-col gap-4 transition-all duration-300',
                  isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60',
                  isCompleted ? clsx(colors.border, colors.glow) : 'border-border',
                  isUnlocked && !isCompleted && 'hover:border-primary/30',
                  'bg-gradient-to-b from-bg-surface to-bg'
                )}
                style={
                  isUnlocked
                    ? {
                        background:
                          'linear-gradient(145deg, rgba(16,16,28,0.98) 0%, rgba(8,8,16,0.98) 100%)',
                        backdropFilter: 'blur(16px)',
                      }
                    : {}
                }
              >
                {/* Chapter number */}
                <div className="flex items-center justify-between">
                  <span
                    className={clsx(
                      'text-xs font-mono font-bold px-3 py-1 rounded-full',
                      colors.badge
                    )}
                  >
                    CHAPTER {chapter.order}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 size={18} className="text-primary" />
                  ) : !isUnlocked ? (
                    <Lock size={16} className="text-muted" />
                  ) : null}
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-100 mb-1">
                    {chapter.title}
                  </h3>
                  <p className="text-xs text-muted font-mono">{chapter.subtitle}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed flex-1">
                  {chapter.description}
                </p>

                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-muted">{solvedCount}/10 puzzles</span>
                    {!isUnlocked && (
                      <span className="text-muted">
                        Requires {chapter.unlockRequirement} puzzles
                      </span>
                    )}
                  </div>
                  <div className="h-1.5 rounded-full bg-bg-surface2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(solvedCount / 10) * 100}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 + 0.3 }}
                      className={clsx(
                        'h-full rounded-full',
                        isCompleted
                          ? 'bg-gradient-to-r from-primary to-secondary'
                          : 'bg-primary/60'
                      )}
                    />
                  </div>
                </div>

                {isUnlocked && (
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2 text-xs font-mono text-muted group-hover:text-primary transition-colors mt-1"
                  >
                    <BookOpen size={12} />
                    <span>{isCompleted ? 'Review chapter' : 'Start investigation'}</span>
                    <ChevronRight size={12} />
                  </motion.div>
                )}

                {/* Shimmer border effect for unlocked chapters */}
                {isUnlocked && !isCompleted && (
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(0,255,136,0.05) 0%, transparent 50%, rgba(0,212,255,0.05) 100%)',
                    }}
                  />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
