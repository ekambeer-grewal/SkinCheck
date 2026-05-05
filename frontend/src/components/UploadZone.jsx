/**
 * UploadZone.jsx
 * Drag-and-drop / click-to-browse image upload panel.
 * Shows a live preview once an image is selected.
 * Triggers a scan-line animation on new image load.
 *
 * Props:
 *   previewUrl   string | null
 *   isDragging   boolean
 *   fileName     string | null
 *   isLoading    boolean
 *   dragHandlers { onDragOver, onDragLeave, onDrop }
 *   onFileChange (File) => void
 *   onPredict    () => void
 */

import { useRef, useEffect, useState } from 'react'

export default function UploadZone({
  previewUrl,
  isDragging,
  fileName,
  isLoading,
  dragHandlers,
  onFileChange,
  onPredict,
}) {
  const fileInputRef = useRef(null)
  const [scanning, setScanning] = useState(false)

  // Trigger scan animation whenever a new image arrives
  useEffect(() => {
    if (!previewUrl) return
    setScanning(false)
    const t = setTimeout(() => {
      setScanning(true)
      // Remove class after animation ends (3 passes × 1.8s ≈ 5.4s)
      const off = setTimeout(() => setScanning(false), 5500)
      return () => clearTimeout(off)
    }, 50)
    return () => clearTimeout(t)
  }, [previewUrl])

  function handleInputChange(e) {
    const f = e.target.files?.[0]
    if (f) onFileChange(f)
    e.target.value = '' // allow re-selecting the same file
  }

  return (
    <div
      className="flex flex-col"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Drop zone */}
      <div
        className="group relative flex flex-col items-center justify-center gap-4 cursor-pointer min-h-[280px] p-8 transition-colors duration-300"
        style={{
          borderBottom: '1px solid var(--border)',
          background: isDragging ? 'rgba(232,193,74,0.03)' : 'transparent',
          borderColor: isDragging ? 'rgba(232,193,74,0.4)' : undefined,
        }}
        {...dragHandlers}
        onClick={() => fileInputRef.current?.click()}
      >
        {/* Corner brackets */}
        <div className="corner-bracket tl" />
        <div className="corner-bracket tr" />
        <div className="corner-bracket bl" />
        <div className="corner-bracket br" />

        {/* Grid hover overlay */}
        <div className="grid-hover absolute inset-0 pointer-events-none" />

        {/* Scan line */}
        <div className={`scan-line ${scanning ? 'scanning' : ''}`} />

        {/* Image preview */}
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Uploaded skin lesion"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <UploadPlaceholder />
        )}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span
          className="text-xs font-light truncate max-w-[200px]"
          style={{ color: 'var(--text2)' }}
        >
          {fileName ?? 'No image selected'}
        </span>

        <PredictButton
          disabled={!previewUrl || isLoading}
          loading={isLoading}
          onClick={onPredict}
        />
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/bmp"
        className="hidden"
        onChange={handleInputChange}
      />
    </div>
  )
}

/* ── Sub-components ── */

function UploadPlaceholder() {
  return (
    <div className="flex flex-col items-center gap-3 relative z-10">
      <div
        className="w-16 h-16 flex items-center justify-center relative"
        style={{ border: '1px solid var(--border2)' }}
      >
        {/* Shimmer overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(232,193,74,0.15), transparent, rgba(232,193,74,0.08))',
          }}
        />
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 4L14 18M14 4L9 9M14 4L19 9"
            stroke="#e8c14a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          />
          <path
            d="M4 20V23C4 23.55 4.45 24 5 24H23C23.55 24 24 23.55 24 23V20"
            stroke="rgba(240,237,232,0.25)" strokeWidth="1.5" strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="text-center">
        <p className="text-[15px] font-medium mb-1" style={{ color: 'var(--text)' }}>
          Drop image here
        </p>
        <p className="text-[14px] font-light" style={{ color: 'var(--text2)' }}>
          or click to browse
        </p>
      </div>

      <p
        className="text-[11px] tracking-widest uppercase"
        style={{ color: 'var(--text3)' }}
      >
        JPG · PNG · WebP
      </p>
    </div>
  )
}

function PredictButton({ disabled, loading, onClick }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick() }}
      disabled={disabled}
      className="btn-shine relative px-7 py-[10px] text-[13px] font-bold tracking-widest uppercase overflow-hidden transition-opacity duration-300 flex-shrink-0"
      style={{
        fontFamily: 'Syne, sans-serif',
        background: 'var(--gold)',
        color: 'var(--bg)',
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.35 : 1,
      }}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <LoadingDots /> Analyzing
        </span>
      ) : (
        'Analyze'
      )}
    </button>
  )
}

function LoadingDots() {
  return (
    <span className="flex items-center gap-1">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="block w-1 h-1 rounded-full bg-[var(--bg)]"
          style={{
            animation: 'dotPulse 1.2s ease-in-out infinite',
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </span>
  )
}
