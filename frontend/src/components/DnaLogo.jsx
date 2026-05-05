/**
 * DnaLogo.jsx
 * Animated DNA/medical SVG icon with orbiting rings.
 * Used on the splash page.
 */

export default function DnaLogo() {
  return (
    <div className="relative w-36 h-36 flex items-center justify-center">
      {/* Outer orbit ring */}
      <div
        className="orbit-ring animate-spin-slow"
        style={{ position: 'absolute', inset: 0 }}
      />
      {/* Inner orbit ring (reverse) */}
      <div
        className="orbit-ring-inner"
        style={{
          position: 'absolute',
          inset: 16,
          borderRadius: '50%',
          border: '1px solid rgba(232,193,74,0.12)',
          animation: 'spin 8s linear infinite reverse',
        }}
      />

      {/* SVG icon */}
      <svg
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[72px] h-[72px] relative z-10"
      >
        <circle cx="36" cy="36" r="28" stroke="rgba(232,193,74,0.15)" strokeWidth="1" />

        {/* DNA strand A */}
        <path
          d="M24 18 C28 24, 44 24, 48 30 C52 36, 28 36, 24 42 C20 48, 44 48, 48 54"
          stroke="#e8c14a" strokeWidth="1.5" fill="none" strokeLinecap="round"
        />
        {/* DNA strand B */}
        <path
          d="M48 18 C44 24, 28 24, 24 30 C20 36, 44 36, 48 42 C52 48, 28 48, 24 54"
          stroke="rgba(232,193,74,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round"
        />

        {/* Cross rungs */}
        <line x1="26.5" y1="21" x2="45.5" y2="21" stroke="#e8c14a" strokeWidth="1" opacity="0.6" />
        <line x1="23"   y1="27" x2="49"   y2="27" stroke="#e8c14a" strokeWidth="1" opacity="0.4" />
        <line x1="23"   y1="45" x2="49"   y2="45" stroke="#e8c14a" strokeWidth="1" opacity="0.4" />
        <line x1="26.5" y1="51" x2="45.5" y2="51" stroke="#e8c14a" strokeWidth="1" opacity="0.6" />

        {/* Center glow dot */}
        <circle cx="36" cy="36" r="6"  fill="rgba(232,193,74,0.15)" />
        <circle cx="36" cy="36" r="3"  fill="#e8c14a" opacity="0.9" />
      </svg>
    </div>
  )
}
