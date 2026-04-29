import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Achievement } from '../types'

interface AchievementToastProps {
  achievement: Achievement
  onDismiss: (id: string) => void
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(achievement.id), 5000)
    return () => clearTimeout(timer)
  }, [achievement.id, onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className="flex items-center gap-3 bg-bg-surface border border-warning/40 rounded-xl p-4 shadow-neon-pink max-w-xs w-full"
      style={{ backdropFilter: 'blur(12px)' }}
    >
      <span className="text-2xl shrink-0">{achievement.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-warning font-bold uppercase tracking-wider mb-0.5">
          Achievement Unlocked!
        </p>
        <p className="text-sm font-semibold text-slate-100 truncate">{achievement.title}</p>
        <p className="text-xs text-muted leading-tight">{achievement.description}</p>
      </div>
      <button
        onClick={() => onDismiss(achievement.id)}
        className="text-muted hover:text-slate-300 transition-colors shrink-0"
      >
        <X size={14} />
      </button>
    </motion.div>
  )
}

interface AchievementToastContainerProps {
  achievements: Achievement[]
  onDismiss: (id: string) => void
}

export function AchievementToastContainer({
  achievements,
  onDismiss,
}: AchievementToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {achievements.map((achievement) => (
          <AchievementToast
            key={achievement.id}
            achievement={achievement}
            onDismiss={onDismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
