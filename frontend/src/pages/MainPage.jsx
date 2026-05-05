/**
 * MainPage.jsx
 * The main analysis dashboard.
 * Slides up from the bottom when `visible` becomes true.
 *
 * Layout:
 *   Header
 *   ┌─────────────────────────────────────────────┐
 *   │  Upload panel (left)  │  Results (right)     │
 *   │  - Image drop zone    │  - 3 pie charts      │
 *   │  - Predict button     │  - Summary           │
 *   └─────────────────────────────────────────────┘
 *   StatusBar
 *
 * Props:
 *   visible  boolean
 */

import AppHeader from '../components/AppHeader'
import BackgroundFX from '../components/BackgroundFX'
import StatusBar from '../components/StatusBar'
import UploadZone from '../components/UploadZone'
import PieChart from '../components/PieChart'
import ResultsSummary from '../components/ResultsSummary'

import { useImageUpload } from '../hooks/useImageUpload'
import { usePrediction } from '../hooks/usePrediction'
import { topPrediction } from '../utils/api'

const MODEL_CONFIG = [
  { key: 'cnn',           label: 'Neural Network',      color: '#e8c14a' },
  { key: 'knn',           label: 'K-Nearest Neighbors', color: '#4ecdc4' },
  { key: 'decision_tree', label: 'Decision Tree',        color: '#9b8ef5' },
]

function statusMessage(uploadState, predStatus) {
  if (predStatus === 'loading')  return 'Sending image to inference API…'
  if (predStatus === 'success')  return 'Analysis complete'
  if (predStatus === 'error')    return 'Error — check backend connection'
  if (uploadState)               return 'Image loaded — ready to analyze'
  return 'System ready — awaiting image input'
}

export default function MainPage({ visible }) {
  const { file, previewUrl, isDragging, selectFile, clearFile, dragHandlers } = useImageUpload()
  const { status, results, run, reset } = usePrediction()

  function handleFileChange(f) {
    selectFile(f)
    reset()
  }

  async function handlePredict() {
    if (!file) return
    await run(file)
  }

  return (
    <div
      className="fixed inset-0 flex flex-col overflow-hidden"
      style={{
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.9s cubic-bezier(0.76,0,0.24,1)',
      }}
    >
      <BackgroundFX />

      <AppHeader isLoading={status === 'loading'} />

      {/* Scrollable content */}
      <main
        className="custom-scroll relative z-10 flex-1 overflow-y-auto px-10 py-12 flex flex-col gap-12"
      >
        {/* Page heading */}
        <div>
          <h2
            className="text-[36px] font-bold tracking-tight leading-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Skin Lesion{' '}
            <em style={{ fontStyle: 'normal', color: 'var(--gold)' }}>Analysis</em>
          </h2>
          <p
            className="mt-2 text-[14px] font-light leading-relaxed max-w-[480px]"
            style={{ color: 'var(--text2)' }}
          >
            Upload a dermoscopy image to receive AI-powered classification
            across three independent models.
          </p>
        </div>

        {/* Two-column layout */}
        <div
          className="grid gap-8"
          style={{ gridTemplateColumns: '380px 1fr', alignItems: 'start' }}
        >
          {/* Left: Upload */}
          <UploadZone
            previewUrl={previewUrl}
            isDragging={isDragging}
            fileName={file?.name ?? null}
            isLoading={status === 'loading'}
            dragHandlers={dragHandlers}
            onFileChange={handleFileChange}
            onPredict={handlePredict}
          />

          {/* Right: Charts + Summary */}
          <div className="flex flex-col gap-5">
            {/* Section header */}
            <div className="flex items-center gap-3">
              <span
                className="text-[13px] font-semibold tracking-[2px] uppercase flex-shrink-0"
                style={{ color: 'var(--text3)' }}
              >
                Model Predictions
              </span>
              <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
            </div>

            {/* Pie charts */}
            <div className="grid grid-cols-3 gap-5">
              {MODEL_CONFIG.map((m, i) => {
                const top = results ? topPrediction(results[m.key]) : null
                return (
                  <PieChart
                    key={m.key}
                    modelName={m.label}
                    color={m.color}
                    confidence={top?.confidence ?? 0}
                    disease={top?.label ?? null}
                    active={status === 'success'}
                    index={i}
                  />
                )
              })}
            </div>

            {/* Summary strip */}
            <ResultsSummary
              results={results}
              visible={status === 'success'}
            />
          </div>
        </div>
      </main>

      <StatusBar message={statusMessage(!!file, status)} />
    </div>
  )
}
