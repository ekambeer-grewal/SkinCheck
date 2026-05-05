/**
 * StatusBar.jsx
 * Thin status bar at the bottom of the main page.
 *
 * Props:
 *   message  string
 */

export default function StatusBar({ message }) {
  return (
    <div
      className="relative z-10 flex items-center gap-5 px-10 py-[10px]"
      style={{
        borderTop: '1px solid var(--border)',
        background: 'rgba(8,8,8,0.9)',
      }}
    >
      {/* Pulsing green dot */}
      <span
        className="block w-[6px] h-[6px] rounded-full flex-shrink-0"
        style={{
          background: '#33cc88',
          animation: 'pulseDot 2s infinite',
        }}
      />
      <span
        className="text-[11px] tracking-[1px] uppercase"
        style={{ color: 'var(--text3)' }}
      >
        {message}
      </span>
    </div>
  )
}
