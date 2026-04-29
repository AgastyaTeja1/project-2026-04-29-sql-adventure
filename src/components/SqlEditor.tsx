import CodeMirror from '@uiw/react-codemirror'
import { sql } from '@codemirror/lang-sql'
import { dracula } from '@uiw/codemirror-theme-dracula'
import { EditorView } from '@codemirror/view'
import { motion } from 'framer-motion'
import { Play, Loader2, RotateCcw } from 'lucide-react'
import clsx from 'clsx'

interface SqlEditorProps {
  value: string
  onChange: (value: string) => void
  onRun: () => void
  isRunning: boolean
  isInitializing: boolean
}

const customTheme = EditorView.theme({
  '&': {
    backgroundColor: 'transparent !important',
    fontSize: '14px',
    fontFamily: '"JetBrains Mono", "Fira Code", monospace',
  },
  '.cm-content': {
    caretColor: '#00ff88',
    padding: '16px',
    minHeight: '160px',
  },
  '.cm-cursor': { borderLeftColor: '#00ff88' },
  '.cm-focused .cm-cursor': { borderLeftColor: '#00ff88' },
  '.cm-activeLine': { backgroundColor: 'rgba(0,255,136,0.04)' },
  '.cm-gutters': {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRight: '1px solid rgba(0,255,136,0.1)',
    color: '#4a5568',
  },
  '.cm-lineNumbers .cm-gutterElement': { paddingRight: '12px', paddingLeft: '8px' },
  '.cm-scroller': { overflow: 'auto' },
})

export function SqlEditor({
  value,
  onChange,
  onRun,
  isRunning,
  isInitializing,
}: SqlEditorProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      if (!isRunning && !isInitializing) onRun()
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-primary font-semibold tracking-wider uppercase">
            SQL Editor
          </span>
          <span className="text-xs text-muted font-mono">Ctrl+Enter to run</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onChange('')}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-slate-300 transition-colors px-2 py-1 rounded"
        >
          <RotateCcw size={12} />
          Clear
        </motion.button>
      </div>

      <motion.div
        className={clsx(
          'relative rounded-xl border overflow-hidden',
          'bg-gradient-to-b from-bg-surface to-bg',
          'transition-all duration-200',
          isRunning
            ? 'border-secondary/50 shadow-neon-cyan'
            : 'border-border hover:border-primary/30'
        )}
        onKeyDown={handleKeyDown}
      >
        {/* Gradient accent border top */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <CodeMirror
          value={value}
          onChange={onChange}
          extensions={[sql(), customTheme]}
          theme={dracula}
          placeholder="-- Write your SQL query here..."
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            autocompletion: true,
            foldGutter: false,
            dropCursor: false,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            syntaxHighlighting: true,
          }}
          className="text-sm"
        />
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0,255,136,0.3)' }}
        whileTap={{ scale: 0.97 }}
        onClick={onRun}
        disabled={isRunning || isInitializing || !value.trim()}
        className={clsx(
          'flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl font-semibold',
          'font-mono text-sm tracking-wider uppercase transition-all duration-200',
          'border-2 shadow-brutal',
          isRunning || isInitializing || !value.trim()
            ? 'bg-bg-surface border-border text-muted cursor-not-allowed shadow-none'
            : 'bg-primary text-bg border-primary hover:bg-primary/90 cursor-pointer'
        )}
      >
        {isInitializing ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Initializing Database...
          </>
        ) : isRunning ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Running Query...
          </>
        ) : (
          <>
            <Play size={16} />
            Run Query
          </>
        )}
      </motion.button>
    </div>
  )
}
