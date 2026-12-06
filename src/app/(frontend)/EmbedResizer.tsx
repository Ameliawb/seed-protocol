'use client'

import { useEffect } from 'react'

/**
 * In embed mode, tell the page that holds the iframe how tall this page is, so it can size the
 * iframe to fit (no inner scrollbar). Only the height is shared.
 */
export function EmbedResizer() {
  useEffect(() => {
    if (window.parent === window) return
    let last = 0
    const send = () => {
      const height = Math.ceil(document.documentElement.scrollHeight)
      if (height !== last) {
        last = height
        window.parent.postMessage({ type: 'seed-protocol:height', height }, '*')
      }
    }
    const ro = new ResizeObserver(send)
    ro.observe(document.body)
    window.addEventListener('load', send)
    send()
    return () => {
      ro.disconnect()
      window.removeEventListener('load', send)
    }
  }, [])
  return null
}
