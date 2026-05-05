/**
 * api.js
 * Handles all communication with the FastAPI backend (/predict endpoint).
 * The backend returns:
 *   { success: true, predictions: { cnn: {...}, knn: {...}, decision_tree: {...} } }
 * Each sub-object maps class names (akiec, bcc, …) to float probabilities.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

/**
 * Full class name mapping from short codes
 */
export const CLASS_LABELS = {
  akiec: 'Actinic Keratosis',
  bcc:   'Basal Cell Carcinoma',
  bkl:   'Benign Keratosis',
  df:    'Dermatofibroma',
  mel:   'Melanoma',
  nv:    'Melanocytic Nevi',
  vasc:  'Vascular Lesion',
}

/**
 * Returns the top prediction { label, confidence } from a probability map.
 * @param {Object} probs  e.g. { mel: 0.72, bcc: 0.14, ... }
 */
export function topPrediction(probs) {
  if (!probs) return { label: '—', confidence: 0 }
  const [topKey, topVal] = Object.entries(probs).reduce(
    (best, curr) => (curr[1] > best[1] ? curr : best),
    ['', 0]
  )
  return {
    code:       topKey,
    label:      CLASS_LABELS[topKey] ?? topKey,
    confidence: Math.round(topVal * 100),
  }
}

/**
 * POST an image file to the backend and return the raw predictions object.
 * Throws on network error or non-2xx response.
 * @param {File} file
 * @returns {Promise<{ cnn, knn, decision_tree }>}
 */
export async function predictImage(file) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${BASE_URL}/predict`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`API error ${response.status}: ${text}`)
  }

  const data = await response.json()

  if (!data.success || !data.predictions) {
    throw new Error('Unexpected API response shape')
  }

  return data.predictions
}

/**
 * Demo fallback data — used when the backend is unreachable.
 * Mirrors the real API shape so the UI code is identical either way.
 */
export function getDemoData() {
  const randomProbs = (winner) => {
    const base = {}
    const keys = Object.keys(CLASS_LABELS)
    let remaining = 1.0
    keys.forEach((k, i) => {
      if (k === winner) return
      if (i === keys.length - 1) { base[k] = remaining; return }
      const v = parseFloat((Math.random() * Math.min(remaining * 0.4, 0.15)).toFixed(4))
      base[k] = v
      remaining -= v
    })
    base[winner] = parseFloat(remaining.toFixed(4))
    return base
  }

  const winners = ['mel', 'bcc', 'nv']
  return {
    cnn:           randomProbs(winners[0]),
    knn:           randomProbs(winners[1]),
    decision_tree: randomProbs(winners[2]),
  }
}
