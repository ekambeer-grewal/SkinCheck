/**
 * useImageUpload.js
 * Manages image file selection via click or drag-and-drop.
 *
 * Returns:
 *   file          File | null
 *   previewUrl    string | null  (object URL, cleaned up automatically)
 *   isDragging    boolean
 *   selectFile(f) manually set a File
 *   clearFile()   resets everything
 *   dragHandlers  { onDragOver, onDragLeave, onDrop }  — spread onto drop target
 */

import { useState, useEffect, useCallback } from 'react'

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp']

export function useImageUpload() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  // Revoke old object URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const selectFile = useCallback((f) => {
    if (!f || !ACCEPTED.includes(f.type)) return
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(f)
    setPreviewUrl(URL.createObjectURL(f))
  }, [previewUrl])

  const clearFile = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl(null)
  }, [previewUrl])

  const onDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const onDragLeave = useCallback(() => setIsDragging(false), [])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) selectFile(dropped)
  }, [selectFile])

  return {
    file,
    previewUrl,
    isDragging,
    selectFile,
    clearFile,
    dragHandlers: { onDragOver, onDragLeave, onDrop },
  }
}
