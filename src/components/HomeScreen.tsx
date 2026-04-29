import { motion } from 'framer-motion'
import { Database, ChevronRight, Zap } from 'lucide-react'
import type { GameProgress } from '../types'
import { TOTAL_PUZZLES, TOTAL_XP } from '../data/chapters'
import { countTotalSolved } from '../lib/progressStore'
import { getUnlockedAchievements } from '../lib/achievements'

interface HomeScreenProps {
  progress: GameProgress
  onPlay: () => void
  onReset: () => void
}

const features = [
  { icon: '🔍', title: '30 SQL Puzzles', desc: 'From basic SELECT to window functions and CTEs' },
  { icon: '📖', title: 'Story-Driven', desc: 'Solve a real detective case across 3 chapters' },
  { icon: '⚡', title: 'Instant Feedback', desc: 'Real SQLite runs in your browser via WebAssembly' },
  { icon: '🏆', title: 'Achievements', desc: '9 achievements to unlock as your skills grow' },
]

export function HomeScreen({ progress, onPlay, onReset }: HomeScreenProps) {
  const solved = countTotalSolved(progress)
  const achievements = getUnlockedAchievements(progress)
  const hasStarted = solved > 0

  return (
    <div className="min-h-screen bg-bg overflow-hidden relative">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 pointer-events-none" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-16 flex flex-col items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-14 h-14 rounded-2xl border-2 border-primary/40 bg-primary/10 flex items-center justify-center shadow-neon-green">
            <Database size={28} className="text-primary" />
          </div>
          <div>
            <span className="font-display text-2xl font-bold text-slate-100 block leading-tight">
              SQL Adventure
            </span>
            <span className="text-xs font-mono text-muted tracking-wider">
              DATABASE DETECTIVE GAME
            </span>
          </div>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10 max-w-2xl"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold text-slate-100 mb-6 leading-tight">
            Master SQL by{' '}
            <span
              className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              Solving Crimes
            </span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            $5 million is missing from DataCorp. As the database detective, write SQL queries to
            uncover suspects, trace transactions, and crack the case — chapter by chapter.
          </p>
        </motion.div>

        {/* Stats (if returning user) */}
        {hasStarted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="grid grid-cols-3 gap-4 mb-8 w-full max-w-sm"
          >
            <div className="text-center p-3 rounded-xl border border-border bg-bg-surface">
              <p className="font-display text-2xl font-bold text-primary">{solved}</p>
              <p className="text-xs font-mono text-muted">/ {TOTAL_PUZZLES} solved</p>
            </div>
            <div className="text-center p-3 rounded-xl border border-border bg-bg-surface">
              <p className="font-display text-2xl font-bold text-warning">{progress.totalXP.toLocaleString()}</p>
              <p className="text-xs font-mono text-muted">/ {TOTAL_XP} XP</p>
            </div>
            <div className="text-center p-3 rounded-xl border border-border bg-bg-surface">
              <p className="font-display text-2xl font-bold text-secondary">{achievements.length}</p>
              <p className="text-xs font-mono text-muted">achievements</p>
            </div>
          </motion.div>
        )}

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,255,136,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={onPlay}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-bg font-display font-bold text-lg border-2 border-primary shadow-brutal"
          >
            <Zap size={20} />
            {hasStarted ? 'Continue Investigation' : 'Start Investigation'}
            <ChevronRight size={20} />
          </motion.button>

          {hasStarted && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onReset}
              className="flex items-center gap-2 px-6 py-4 rounded-2xl border border-border text-slate-400 font-mono hover:border-error/30 hover:text-error transition-colors"
            >
              Reset Progress
            </motion.button>
          )}
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="p-4 rounded-xl border border-border bg-bg-surface flex flex-col gap-2 hover:border-primary/30 transition-colors"
              style={{
                background: 'rgba(16,16,28,0.8)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span className="text-2xl">{f.icon}</span>
              <h3 className="text-sm font-display font-semibold text-slate-200">{f.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* SQL concepts covered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-xs font-mono text-muted uppercase tracking-wider mb-3">
            SQL Concepts Covered
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'SELECT', 'WHERE', 'ORDER BY', 'GROUP BY', 'HAVING', 'JOIN', 'LEFT JOIN',
              'SUBQUERIES', 'CTEs', 'WINDOW FUNCTIONS', 'CASE WHEN', 'STRING FUNCTIONS',
              'DATE FUNCTIONS', 'UNION ALL', 'COALESCE',
            ].map((concept) => (
              <span
                key={concept}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-bg-surface border border-border text-muted hover:text-primary hover:border-primary/30 transition-colors"
              >
                {concept}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
