/**
 * SplashPage.jsx
 * Initial fullscreen landing screen with:
 *   - Gold breathing glow
 *   - Animated DNA logo with orbiting rings
 *   - Brand name and tagline
 *   - "Initialize Analysis" CTA button
 *   - Floating particle field
 *
 * Props:
 *   visible   boolean  — whether the page is rendered
 *   exiting   boolean  — triggers slide-up exit animation
 *   onStart   () => void
 */

import DnaLogo from '../components/DnaLogo'
import ParticleField from '../components/ParticleField'

export default function SplashPage({ visible, exiting, onStart }) {
  if (!visible && !exiting) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        background: 'var(--bg)',
        transform: exiting ? 'translateY(-100%)' : 'translateY(0)',
        opacity: exiting ? 0 : 1,
        transition: 'transform 0.9s cubic-bezier(0.76,0,0.24,1), opacity 0.9s ease',
      }}
    >
      <ParticleField count={30} />

      {/* Breathing glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '520px',
          height: '520px',
          background: 'radial-gradient(circle, rgba(232,193,74,0.35) 0%, transparent 70%)',
          animation: 'breathe 3s ease-in-out infinite',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-9">
        <DnaLogo />

        {/* Brand */}
        <div className="flex flex-col items-center gap-1">
          <h1
            className="text-[52px] font-extrabold tracking-tight leading-none text-center"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Skin<span style={{ color: 'var(--gold)' }}>Check</span>
          </h1>
          <p
            className="text-[13px] tracking-[3px] uppercase font-light text-center"
            style={{ color: 'var(--text3)' }}
          >
            Skin Cancer Analysis System
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="btn-sweep px-[52px] py-[14px] text-[14px] font-semibold tracking-[3px] uppercase"
          style={{
            fontFamily: 'Syne, sans-serif',
            border: '1px solid rgba(232,193,74,0.4)',
            color: 'var(--gold)',
            background: 'transparent',
            cursor: 'pointer',
          }}
        >
          <span>Initialize Analysis</span>
        </button>
      </div>
    </div>
  )
}
