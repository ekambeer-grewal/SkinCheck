/**
 * ParticleField.jsx
 * Generates floating gold particles that drift upward.
 * Purely decorative — rendered in the splash background.
 */

import { useMemo } from 'react'

export default function ParticleField({ count = 30 }) {
  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      dur: 4 + Math.random() * 8,
      delay: Math.random() * 8,
      size: 1 + Math.random() * 2,
    }))
  , [count])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[var(--gold)] opacity-0"
          style={{
            left: `${p.x}%`,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--dur': `${p.dur}s`,
            '--delay': `${p.delay}s`,
            animation: `floatUp ${p.dur}s ease-in ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
