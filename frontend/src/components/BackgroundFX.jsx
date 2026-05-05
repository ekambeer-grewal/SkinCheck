/**
 * BackgroundFX.jsx
 * Purely decorative ambient glows that drift slowly.
 * One gold light top-right, one teal light bottom-left.
 */

export default function BackgroundFX() {
  return (
    <>
      {/* Top-right gold glow */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          top: '-200px',
          right: '-200px',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(232,193,74,0.06) 0%, transparent 65%)',
          animation: 'drift 8s ease-in-out infinite',
          zIndex: 0,
        }}
      />
      {/* Bottom-left teal glow */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          bottom: '-300px',
          left: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(78,205,196,0.04) 0%, transparent 65%)',
          animation: 'drift 11s ease-in-out infinite reverse',
          zIndex: 0,
        }}
      />
    </>
  )
}
