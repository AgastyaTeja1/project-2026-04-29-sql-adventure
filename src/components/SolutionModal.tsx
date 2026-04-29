import { motion, AnimatePresence } from 'framer-motion'
import { X, Code2 } from 'lucide-react'
import CodeMirror from '@uiw/react-codemirror'
import { sql } from '@codemirror/lang-sql'
import { dracula } from '@uiw/codemirror-theme-dracula'
import type { Puzzle } from '../types'

interface SolutionModalProps {
  puzzle: Puzzle
  onClose: () => void
  onApply: (query: string) => void
}

export function SolutionModal({ puzzle, onClose, onApply }: SolutionModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-lg w-full rounded-2xl border border-error/30 overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, rgba(16,16,28,0.99) 0%, rgba(8,8,16,0.99) 100%)',
          }}
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Code2 size={16} className="text-error" />
              <span className="font-mono text-sm font-semibold text-error">Canonical Solution</span>
            </div>
            <button onClick={onClose} className="text-muted hover:text-slate-300 transition-colors">
              <X size={16} />
            </button>
          </div>

          <div className="p-4 flex flex-col gap-4">
            <p className="text-xs text-muted leading-relaxed">
              This is one valid solution. Your query is correct if it returns the same results, even
              if written differently.
            </p>

            <div className="rounded-xl border border-border overflow-hidden">
              <CodeMirror
                value={puzzle.canonicalSolution}
                extensions={[sql()]}
                theme={dracula}
                editable={false}
                basicSetup={{ lineNumbers: false, foldGutter: false }}
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onApply(puzzle.canonicalSolution)
                  onClose()
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-error/10 border border-error/30 text-error text-sm font-mono hover:bg-error/20 transition-colors"
              >
                Copy to Editor
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-border text-muted text-sm font-mono hover:border-primary/30 transition-colors"
              >
                Close
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
