/**
 * DisclaimerModal.jsx
 * Overlay warning that this tool is not a medical device.
 * Appears after the splash-to-main transition.
 *
 * Props:
 *   visible   boolean
 *   onDismiss () => void
 */

export default function DisclaimerModal({ visible, onDismiss }) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(8px)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'all' : 'none',
        transition: 'opacity 0.5s ease',
      }}
    >
      <div
        className="relative max-w-[480px] w-[90%] p-12 bg-[var(--bg3)]"
        style={{
          border: '1px solid var(--border2)',
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.96)',
          transition: 'transform 0.5s cubic-bezier(0.34,1.2,0.64,1)',
        }}
      >
        {/* Corner accents */}
        <div className="modal-corner tl" />
        <div className="modal-corner tr" />
        <div className="modal-corner bl" />
        <div className="modal-corner br" />

        {/* Warning icon */}
        <div
          className="w-[52px] h-[52px] flex items-center justify-center mb-6"
          style={{ border: '1px solid rgba(224,85,85,0.3)', background: 'rgba(224,85,85,0.08)' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 19h20L12 2Z" stroke="#e05555" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M12 9v5M12 16.5v.5" stroke="#e05555" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        <h2
          className="text-[22px] font-bold tracking-tight mb-4 leading-snug"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Medical Disclaimer
        </h2>

        <p className="text-[14px] leading-[1.75] mb-8 font-light" style={{ color: 'var(--text2)' }}>
          This tool is intended for{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>
            research and educational purposes only
          </strong>
          . It does not constitute medical advice, diagnosis, or treatment.
          <br /><br />
          AI predictions may be{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>
            inaccurate or misleading
          </strong>
          . Never use these results as a substitute for professional medical evaluation.
          If you have concerns about a skin lesion, please consult a qualified dermatologist
          immediately.
        </p>

        <button
          onClick={onDismiss}
          className="btn-fill w-full py-[14px] text-[13px] tracking-[2px] uppercase font-semibold"
          style={{
            fontFamily: 'Syne, sans-serif',
            border: '1px solid var(--gold)',
            color: 'var(--gold)',
            background: 'transparent',
            cursor: 'pointer',
          }}
        >
          <span>I Understand — Continue</span>
        </button>
      </div>
    </div>
  )
}
