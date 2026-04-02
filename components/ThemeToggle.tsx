'use client'

import { motion } from 'framer-motion'
import { Sun, Moon } from '@phosphor-icons/react'

interface ThemeToggleProps {
  isDark: boolean
  onToggle: () => void
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      className="fixed top-4 right-4 z-50 flex items-center justify-center w-10 h-10 rounded-full transition-colors"
      style={{
        background: 'var(--surface-raised)',
        border: '1px solid var(--border)',
        color: 'var(--text-secondary)',
      }}
      whileHover={{ scale: 1.08, color: 'var(--accent)' }}
      whileTap={{ scale: 0.94 }}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
    >
      <motion.div
        key={isDark ? 'moon' : 'sun'}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        {isDark ? <Sun size={18} weight="duotone" /> : <Moon size={18} weight="duotone" />}
      </motion.div>
    </motion.button>
  )
}
