/**
 * ResultsSummary.jsx
 * Displays a natural-language summary of the three models' predictions.
 * Shown only after a successful prediction.
 *
 * Props:
 *   results   { cnn, knn, decision_tree } raw probability maps
 *   visible   boolean
 */

import { topPrediction } from '../utils/api'

export default function ResultsSummary({ results, visible }) {
  if (!visible || !results) return null

  const nn  = topPrediction(results.cnn)
  const knn = topPrediction(results.knn)
  const dt  = topPrediction(results.decision_tree)

  const allAgree = nn.label === knn.label && knn.label === dt.label

  return (
    <div
      className="mt-1 px-6 py-5"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        animation: 'fadeUp 0.5s cubic-bezier(0.34,1.2,0.64,1) forwards',
      }}
    >
      <p
        className="text-[11px] tracking-[2px] uppercase mb-3"
        style={{ color: 'var(--text3)' }}
      >
        Analysis Summary
      </p>

      {allAgree ? (
        <p className="text-[14px] leading-[1.75] font-light" style={{ color: 'var(--text2)' }}>
          All three models are in{' '}
          <strong style={{ color: 'var(--gold)', fontWeight: 500 }}>agreement</strong>: the
          lesion is classified as{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>{nn.label}</strong>.
          Please consult a qualified dermatologist for confirmation.
        </p>
      ) : (
        <p className="text-[14px] leading-[1.75] font-light" style={{ color: 'var(--text2)' }}>
          Models produced{' '}
          <strong style={{ color: 'var(--text2)', fontWeight: 500 }}>divergent predictions</strong>.{' '}
          Neural Network:{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>{nn.label}</strong>{' '}
          ({nn.confidence}%), KNN:{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>{knn.label}</strong>{' '}
          ({knn.confidence}%), Decision Tree:{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>{dt.label}</strong>{' '}
          ({dt.confidence}%). A dermatologist consultation is strongly recommended.
        </p>
      )}

      {/* All-classes breakdown */}
      <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        <p className="text-[11px] tracking-[2px] uppercase mb-3" style={{ color: 'var(--text3)' }}>
          Neural Network — Full Distribution
        </p>
        <ClassBreakdown probs={results.cnn} highlightKey={nn.code} />
      </div>
    </div>
  )
}

function ClassBreakdown({ probs, highlightKey }) {
  if (!probs) return null

  const sorted = Object.entries(probs)
    .map(([k, v]) => ({ key: k, val: v }))
    .sort((a, b) => b.val - a.val)

  const max = sorted[0].val

  return (
    <div className="flex flex-col gap-2">
      {sorted.map(({ key, val }) => {
        const pct = Math.round(val * 100)
        const isTop = key === highlightKey
        return (
          <div key={key} className="flex items-center gap-3">
            <span
              className="text-[11px] font-mono w-[28px] flex-shrink-0"
              style={{ color: isTop ? 'var(--gold)' : 'var(--text3)', textTransform: 'uppercase' }}
            >
              {key}
            </span>
            <div className="flex-1 h-[3px] rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(val / max) * 100}%`,
                  background: isTop ? 'var(--gold)' : 'rgba(255,255,255,0.18)',
                  transition: 'width 1.2s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              />
            </div>
            <span
              className="text-[12px] font-light w-[36px] text-right flex-shrink-0"
              style={{ color: isTop ? 'var(--gold)' : 'var(--text3)' }}
            >
              {pct}%
            </span>
          </div>
        )
      })}
    </div>
  )
}
