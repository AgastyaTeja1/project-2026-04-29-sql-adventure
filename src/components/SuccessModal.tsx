import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronRight, Star, RotateCcw } from 'lucide-react'
import type { Puzzle } from '../types'

interface SuccessModalProps {
  puzzle: Puzzle
  isLastPuzzle: boolean
  onNext: () => void
  onChapterSelect: () => void
}

export function SuccessModal({ puzzle, isLastPuzzle, onNext, onChapterSelect }: SuccessModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={isLastPuzzle ? onChapterSelect : onNext}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 40 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-md w-full rounded-2xl border border-primary/40 overflow-hidden shadow-neon-green"
          style={{
            background:
              'linear-gradient(145deg, rgba(16,16,28,0.99) 0%, rgba(8,8,16,0.99) 100%)',
          }}
        >
          {/* Top gradient bar */}
          <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary animate-shimmer bg-[length:200%_100%]" />

          <div className="p-8 flex flex-col items-center text-center gap-5">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, delay: 0.1 }}
            >
              <CheckCircle2 size={56} className="text-primary" />
            </motion.div>

            {/* XP Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-warning/40 bg-warning/10"
            >
              <Star size={14} className="text-warning" />
              <span className="text-warning font-mono font-bold text-sm">
                +{puzzle.xpReward} XP Earned!
              </span>
            </motion.div>

            <div>
              <h2 className="font-display text-2xl font-bold text-slate-100 mb-2">
                {isLastPuzzle ? '🎉 Chapter Complete!' : 'Puzzle Solved!'}
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">{puzzle.successMessage}</p>
            </div>

            <div className="flex flex-col gap-3 w-full">
              {!isLastPuzzle && (
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onNext}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-primary text-bg font-semibold font-mono border-2 border-primary shadow-brutal"
                >
                  Next Puzzle
                  <ChevronRight size={16} />
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onChapterSelect}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl border border-border text-slate-300 font-mono text-sm hover:border-primary/30 transition-colors"
              >
                <RotateCcw size={14} />
                {isLastPuzzle ? 'Back to Chapters' : 'Chapter Map'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
