/**
 * PieChart.jsx
 * Animated donut/ring chart showing a single model's top-prediction confidence.
 *
 * Props:
 *   modelName   string          e.g. "Neural Network"
 *   color       string          CSS color for the arc
 *   confidence  number          0–100
 *   disease     string | null   predicted class label
 *   active      boolean         whether results have been received
 *   index       number          stagger index (0, 1, 2)
 */

import { useEffect, useRef, useState } from 'react'

const RADIUS = 56
const CIRCUMFERENCE = 2 * Math.PI * RADIUS  // ≈ 351.86

export default function PieChart({ modelName, color, confidence, disease, active, index }) {
  const arcRef = useRef(null)
  const [displayPct, setDisplayPct] = useState(0)

  useEffect(() => {
    if (!active) {
      // Reset
      if (arcRef.current) arcRef.current.style.strokeDasharray = `0 ${CIRCUMFERENCE}`
      setDisplayPct(0)
      return
    }

    // Stagger entrance by model index
    const delay = index * 200

    const timer = setTimeout(() => {
      // Animate the SVG arc
      if (arcRef.current) {
        const dash = (confidence / 100) * CIRCUMFERENCE
        arcRef.current.style.strokeDasharray = `${dash} ${CIRCUMFERENCE}`
      }

      // Animate the counter
      const duration = 1400
      const startTime = performance.now()
      const tick = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const ease = 1 - Math.pow(1 - progress, 2.5)
        setDisplayPct(Math.round(confidence * ease))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)

    return () => clearTimeout(timer)
  }, [active, confidence, index])

  return (
    <div
      className={`card-glow-line flex flex-col items-center gap-4 relative overflow-hidden px-5 py-7 transition-all duration-400 ${active ? 'card-active' : ''}`}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${active ? 'rgba(232,193,74,0.25)' : 'var(--border)'}`,
        transition: 'border-color 0.4s',
      }}
    >
      {/* Model label */}
      <p
        className="text-[10px] tracking-[2.5px] uppercase text-center font-normal"
        style={{ color: 'var(--text3)' }}
      >
        {modelName}
      </p>

      {/* Donut ring */}
      <div className="relative w-[140px] h-[140px] flex-shrink-0">
        <svg
          className="w-[140px] h-[140px]"
          viewBox="0 0 140 140"
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* Track */}
          <circle
            cx="70" cy="70" r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="8"
          />
          {/* Animated arc */}
          <circle
            ref={arcRef}
            cx="70" cy="70" r={RADIUS}
            className="pie-arc"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            style={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }}
          />
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-[26px] font-bold leading-none"
            style={{ fontFamily: 'Syne, sans-serif', color }}
          >
            {displayPct}%
          </span>
          <span className="text-[10px] tracking-wider mt-0.5" style={{ color: 'var(--text3)' }}>
            confidence
          </span>
        </div>
      </div>

      {/* Thin progress bar */}
      <div className="w-full h-[2px]" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className="h-full"
          style={{
            background: color,
            width: active ? `${confidence}%` : '0%',
            transition: 'width 1.6s cubic-bezier(0.34,1.56,0.64,1)',
            transitionDelay: `${index * 0.2}s`,
          }}
        />
      </div>

      {/* Predicted disease */}
      <div
        className="text-[14px] font-medium text-center leading-snug min-h-[36px] flex items-center justify-center"
        style={{
          color: active ? 'var(--text)' : 'var(--text3)',
          fontSize: active ? '14px' : '12px',
          fontWeight: active ? 500 : 300,
          letterSpacing: active ? 'normal' : '1px',
          transition: 'all 0.4s ease',
          transitionDelay: active ? `${index * 0.2 + 0.5}s` : '0s',
        }}
      >
        {active && disease ? disease : 'Awaiting input'}
      </div>
    </div>
  )
}
