'use client'

import { useEffect, useRef, useCallback } from 'react'

interface Ripple {
  id: number
  x: number
  y: number
  color: string
  el: HTMLDivElement
}

const RIPPLE_COLORS = [
  'rgba(6,182,212,0.45)',
  'rgba(99,102,241,0.4)',
  'rgba(236,72,153,0.35)',
  'rgba(16,185,129,0.4)',
  'rgba(245,158,11,0.4)',
  'rgba(6,182,212,0.45)',
]

let hue = 180

export default function MouseGradient() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isActive = useRef(false)
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const rippleId = useRef(0)

  const showGradient = useCallback(() => {
    if (!overlayRef.current) return
    overlayRef.current.classList.remove('faded')
    isActive.current = true
  }, [])

  const scheduleHide = useCallback(() => {
    if (inactivityTimer.current) clearTimeout(inactivityTimer.current)
    inactivityTimer.current = setTimeout(() => {
      if (overlayRef.current) overlayRef.current.classList.add('faded')
      isActive.current = false
    }, 2200)
  }, [])

  const updateGradient = useCallback((x: number, y: number) => {
    if (!overlayRef.current) return
    hue = (hue + 0.4) % 360

    overlayRef.current.style.background = `
      radial-gradient(
        700px circle at ${x}px ${y}px,
        hsla(${hue}, 90%, 60%, 0.13),
        hsla(${(hue + 60) % 360}, 85%, 65%, 0.07) 40%,
        transparent 70%
      )
    `
  }, [])

  const spawnRipple = useCallback((x: number, y: number) => {
    const id = rippleId.current++
    const colorIdx = id % RIPPLE_COLORS.length
    const color = RIPPLE_COLORS[colorIdx]
    const size = 80 + Math.random() * 60

    const el = document.createElement('div')
    el.className = 'splash-ripple'
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x - size / 2}px;
      top: ${y - size / 2}px;
      background: ${color};
    `
    document.body.appendChild(el)

    setTimeout(() => {
      el.remove()
    }, 750)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY
      showGradient()
      updateGradient(e.clientX, e.clientY)
      scheduleHide()
    }

    const handleClick = (e: MouseEvent) => {
      // Spawn multiple ripples in a cluster for liquid feel
      for (let i = 0; i < 3; i++) {
        const offsetX = (Math.random() - 0.5) * 30
        const offsetY = (Math.random() - 0.5) * 30
        setTimeout(() => {
          spawnRipple(e.clientX + offsetX, e.clientY + offsetY)
        }, i * 60)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current)
    }
  }, [showGradient, updateGradient, scheduleHide, spawnRipple])

  return (
    <div
      ref={overlayRef}
      className="mouse-gradient-overlay faded"
      aria-hidden="true"
    />
  )
}
