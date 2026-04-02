'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

type AvatarState = 'idle' | 'thinking' | 'speaking'

interface AvatarProps {
  state: AvatarState
  size?: number
}

// Head motion variants — keyed by state name so animate={state} works directly
const headVariants = {
  idle: {
    rotate: 0,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  thinking: {
    rotate: [-2, 2, -2],
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  speaking: {
    y: [0, -3, 0],
    transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function Avatar({ state, size = 160 }: AvatarProps) {
  const [isBlinking, setIsBlinking] = useState(false)

  // Random blink loop — client-only, no SSR conflict
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>
    let running = true

    function scheduleBlink() {
      if (!running) return
      const delay = 2800 + Math.random() * 2000
      timeoutId = setTimeout(() => {
        if (!running) return
        setIsBlinking(true)
        setTimeout(() => {
          if (!running) return
          setIsBlinking(false)
          scheduleBlink()
        }, 150)
      }, delay)
    }

    scheduleBlink()
    return () => {
      running = false
      clearTimeout(timeoutId)
    }
  }, [])

  const mouthPath =
    state === 'speaking'
      ? 'M 68 115 Q 80 128 92 115'
      : state === 'thinking'
      ? 'M 70 118 Q 80 116 90 118'
      : 'M 68 114 Q 80 126 92 114'

  // transformBox + transformOrigin on SVG groups ensures correct scale pivot
  const eyeStyle: React.CSSProperties = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
  }

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Ambient glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow:
            state === 'thinking'
              ? [
                  '0 0 24px rgba(6,182,212,0.25)',
                  '0 0 48px rgba(6,182,212,0.5)',
                  '0 0 24px rgba(6,182,212,0.25)',
                ]
              : state === 'speaking'
              ? [
                  '0 0 32px rgba(6,182,212,0.4)',
                  '0 0 56px rgba(6,182,212,0.65)',
                  '0 0 32px rgba(6,182,212,0.4)',
                ]
              : '0 0 20px rgba(6,182,212,0.15)',
        }}
        transition={{
          duration: 1.8,
          repeat: state !== 'idle' ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Breathing wrapper — only active in idle */}
      <motion.div
        animate={
          state === 'idle'
            ? { scale: [1, 1.018, 1], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }
            : { scale: 1 }
        }
        style={{ width: size, height: size }}
      >
        {/* Head motion — uses variants keyed by state name */}
        <motion.div
          animate={state}
          variants={headVariants}
          style={{ width: '100%', height: '100%' }}
        >
          <svg
            viewBox="0 0 160 160"
            width={size}
            height={size}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background circle */}
            <circle
              cx="80" cy="80" r="78"
              fill="var(--surface-raised)"
              stroke="var(--border)"
              strokeWidth="1"
            />

            {/* Face */}
            <ellipse cx="80" cy="90" rx="46" ry="52" fill="#FDDBB4" />

            {/* Hair */}
            <ellipse cx="80" cy="52" rx="46" ry="28" fill="#1a1a2e" />
            <rect x="34" y="52" width="12" height="28" rx="6" fill="#1a1a2e" />
            <rect x="114" y="52" width="12" height="28" rx="6" fill="#1a1a2e" />
            <ellipse cx="70" cy="46" rx="14" ry="6" fill="#2a2a4e" opacity="0.5" />

            {/* Ears */}
            <ellipse cx="34" cy="92" rx="7" ry="9" fill="#FDDBB4" />
            <ellipse cx="126" cy="92" rx="7" ry="9" fill="#FDDBB4" />
            <ellipse cx="34" cy="92" rx="4" ry="6" fill="#f0c090" />
            <ellipse cx="126" cy="92" rx="4" ry="6" fill="#f0c090" />

            {/* Eyebrows — animate y, not position props */}
            <motion.g
              animate={{ y: state === 'thinking' ? -2 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <path d="M 55 74 Q 65 70 72 73" stroke="#5a3825" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 88 73 Q 95 70 105 74" stroke="#5a3825" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>

            {/* Left eye — scaleY blink, transformBox keeps pivot centered */}
            <motion.g
              animate={{ scaleY: isBlinking ? 0.05 : 1 }}
              transition={{ duration: 0.08 }}
              style={eyeStyle}
            >
              <ellipse cx="63" cy="85" rx="7" ry="8" fill="#1a1a1a" />
              <ellipse cx="63" cy="85" rx="4" ry="4.5" fill="#2d5a8e" />
              <circle cx="66" cy="82" r="2.5" fill="white" opacity="0.85" />
              <circle cx="65" cy="83" r="1.5" fill="white" opacity="0.6" />
            </motion.g>

            {/* Right eye */}
            <motion.g
              animate={{ scaleY: isBlinking ? 0.05 : 1 }}
              transition={{ duration: 0.08 }}
              style={eyeStyle}
            >
              <ellipse cx="97" cy="85" rx="7" ry="8" fill="#1a1a1a" />
              <ellipse cx="97" cy="85" rx="4" ry="4.5" fill="#2d5a8e" />
              <circle cx="100" cy="82" r="2.5" fill="white" opacity="0.85" />
              <circle cx="99" cy="83" r="1.5" fill="white" opacity="0.6" />
            </motion.g>

            {/* Nose */}
            <path
              d="M 78 97 Q 80 103 82 97"
              stroke="#e0a070"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Mouth — morphs between states */}
            <motion.path
              animate={{ d: mouthPath }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              stroke="#c0704a"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cheek blush */}
            <ellipse cx="52" cy="100" rx="9" ry="5" fill="#f4a0a0" opacity="0.3" />
            <ellipse cx="108" cy="100" rx="9" ry="5" fill="#f4a0a0" opacity="0.3" />

            {/* Accent ring */}
            <circle
              cx="80" cy="80" r="78"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.5"
              opacity="0.4"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Thinking dots below avatar */}
      <AnimatePresence>
        {state === 'thinking' && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-8 flex gap-1.5 items-center"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--accent)' }}
                animate={{ scale: [0.5, 1, 0.5], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
