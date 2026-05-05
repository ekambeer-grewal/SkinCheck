/**
 * AppHeader.jsx
 * Top navigation bar shown on the main analysis page.
 *
 * Props:
 *   isLoading  boolean  — shows animated dots when predicting
 */

export default function AppHeader({ isLoading }) {
  return (
    <header
      className="relative z-10 flex items-center justify-between px-10 py-5"
      style={{
        borderBottom: '1px solid var(--border)',
        background: 'rgba(8,8,8,0.8)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div
        className="text-[22px] font-extrabold tracking-tight"
        style={{ fontFamily: 'Syne, sans-serif' }}
      >
        Skin<span style={{ color: 'var(--gold)' }}>Check</span>
      </div>

      <div className="flex items-center gap-5">
        {isLoading && (
          <div className="flex items-center gap-1">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-1 h-1 rounded-full"
                style={{
                  background: 'var(--gold)',
                  opacity: 0.3,
                  animation: 'dotPulse 1.2s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        )}
        <div
          className="text-[10px] tracking-[2px] uppercase px-3 py-[5px]"
          style={{
            color: 'var(--text3)',
            border: '1px solid var(--border)',
          }}
        >
          Research Preview
        </div>
      </div>
    </header>
  )
}
