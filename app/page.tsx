'use client'

import { useChat } from 'ai/react'
import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { PaperPlaneRight } from '@phosphor-icons/react'

import Avatar from '@/components/Avatar'
import MouseGradient from '@/components/MouseGradient'
import ProjectCards from '@/components/ProjectCards'
import ThemeToggle from '@/components/ThemeToggle'

type AvatarState = 'idle' | 'thinking' | 'speaking'

const SUGGESTIONS = [
  'Show me your best projects',
  'What tools do you use?',
  'How can we collaborate?',
  'Tell me a fun fact',
]

function parseContent(content: string) {
  const showProjects = content.includes('[SHOW_PROJECTS]')
  const text = content.replace('[SHOW_PROJECTS]', '').trim()
  return { text, showProjects }
}

export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [avatarState, setAvatarState] = useState<AvatarState>('idle')
  const [hasStarted, setHasStarted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, input, handleInputChange, handleSubmit, isLoading, append, stop } = useChat({
    api: '/api/chat',
    onResponse: () => setAvatarState('speaking'),
    onFinish: () => setAvatarState('idle'),
    onError: () => setAvatarState('idle'),
  })

  useEffect(() => {
    if (isLoading && avatarState !== 'speaking') setAvatarState('thinking')
  }, [isLoading, avatarState])

  useEffect(() => {
    if (messages.length > 0) setHasStarted(true)
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Restore persisted theme — client-only, no SSR mismatch
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDark(saved === 'dark' || (!saved && prefersDark))
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const sendSuggestion = useCallback(
    (text: string) => {
      if (isLoading) return
      setHasStarted(true)
      append({ role: 'user', content: text })
    },
    [isLoading, append]
  )

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    setHasStarted(true)
    handleSubmit(e)
  }

  // Layout transitions use CSS, not Framer Motion animate —
  // animating non-transform/opacity props via FM causes SSR inline-style mismatch.
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

  return (
    <div
      suppressHydrationWarning
      className="relative flex flex-col min-h-[100dvh] overflow-hidden"
      style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}
    >
      <MouseGradient />
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark((d) => !d)} />

      <div className="relative z-10 flex flex-col items-center w-full flex-1 px-4">

        {/* Avatar + Greeting */}
        <div
          className="flex flex-col items-center"
          style={{
            paddingTop: hasStarted ? '1.5rem' : '15vh',
            gap: hasStarted ? '0.5rem' : '1rem',
            transition: `padding-top 0.55s ${ease}, gap 0.55s ${ease}`,
          }}
        >
          {/* scale = transform → safe for Framer Motion */}
          <motion.div
            animate={{ scale: hasStarted ? 0.72 : 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Avatar state={avatarState} size={160} />
          </motion.div>

          {/* opacity → safe for Framer Motion */}
          <motion.div
            className="text-center"
            animate={{ opacity: hasStarted ? 0.6 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <h1
              className="font-bold tracking-tight"
              style={{
                color: 'var(--text-primary)',
                lineHeight: 1.1,
                fontSize: hasStarted ? '1.25rem' : '2rem',
                transition: `font-size 0.55s ${ease}`,
              }}
            >
              Hey, I&apos;m Mark 👋
            </h1>

            <AnimatePresence>
              {!hasStarted && (
                <motion.p
                  initial={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3 }}
                  className="mt-1.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  AI Automation Specialist&nbsp;·&nbsp;Philippines
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Messages */}
        <div className="w-full max-w-2xl flex-1 flex flex-col mt-4 pb-2">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isUser = msg.role === 'user'
              const { text, showProjects } = parseContent(msg.content)

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex w-full mb-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {isUser ? (
                    <div
                      className="max-w-[78%] px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm leading-relaxed"
                      style={{
                        background: 'var(--user-bubble)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {text}
                    </div>
                  ) : (
                    <div className="max-w-[88%] flex flex-col gap-2">
                      <div
                        className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm ai-prose"
                        style={{
                          background: 'var(--ai-bubble)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border)',
                          boxShadow: '0 4px 16px rgba(6,182,212,0.06)',
                        }}
                      >
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({ href, children }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--accent)' }}
                              >
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {text}
                        </ReactMarkdown>
                      </div>
                      {showProjects && <ProjectCards />}
                    </div>
                  )}
                </motion.div>
              )
            })}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isLoading && avatarState === 'thinking' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25 }}
                className="flex justify-start mb-3"
              >
                <div
                  className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-tl-sm"
                  style={{ background: 'var(--ai-bubble)', border: '1px solid var(--border)' }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ background: 'var(--accent)' }}
                      animate={{ scale: [0.5, 1, 0.5], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion chips */}
        <AnimatePresence>
          {!hasStarted && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.2 } }}
              transition={{ delay: 0.3, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl flex flex-wrap justify-center gap-2 mb-4"
            >
              {SUGGESTIONS.map((s, i) => (
                <motion.button
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.07 }}
                  onClick={() => sendSuggestion(s)}
                  className="suggestion-chip text-xs px-3.5 py-2 rounded-full cursor-pointer"
                >
                  {s}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat input */}
        <div className="w-full max-w-2xl pb-5 pt-1">
          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask me anything…"
              className="chat-input flex-1 px-4 py-3 rounded-2xl text-sm"
              autoComplete="off"
              disabled={isLoading}
            />
            {isLoading ? (
              <motion.button
                type="button"
                onClick={stop}
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
                whileTap={{ scale: 0.94 }}
                title="Stop generating"
              >
                <div className="w-3 h-3 rounded-sm" style={{ background: 'var(--text-secondary)' }} />
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                disabled={!input.trim()}
                className="send-btn shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white"
                whileTap={{ scale: 0.94 }}
                title="Send"
              >
                <PaperPlaneRight size={16} weight="fill" />
              </motion.button>
            )}
          </form>

          <AnimatePresence>
            {hasStarted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center gap-4 mt-3"
              >
                <a
                  href="https://calendly.com/calixtocreatives/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs"
                  style={{ color: 'var(--accent)' }}
                >
                  Book a call
                </a>
                <span style={{ color: 'var(--border)' }}>·</span>
                <a
                  href="mailto:calixtocreatives@gmail.com"
                  className="text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Email me
                </a>
                <span style={{ color: 'var(--border)' }}>·</span>
                <a
                  href="https://linkedin.com/in/markcalixto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  LinkedIn
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
