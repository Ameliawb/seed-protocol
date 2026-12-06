'use client'

import React, { useCallback, useEffect, useState } from 'react'

/** Payload-served images go through Next's image optimizer so the grid loads small thumbnails. */
const thumb = (src: string) => (src.startsWith('/') ? `/_next/image?url=${encodeURIComponent(src)}&w=384&q=75` : src)

export type Pile = { id: string | number; dlite: string; src?: string | null; alt: string; notes?: string | null }

/**
 * Grid of seed piles. Click one to see it larger; arrow keys move through the edition.
 * When embedded (the iframe grows to full height), the viewer opens next to the clicked pile
 * instead of fixed to the window, so it appears where the visitor is looking.
 */
export function SeedGallery({ piles, embed = false }: { piles: Pile[]; embed?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const [anchorY, setAnchorY] = useState(0)

  const openAt = (i: number, el: HTMLElement) => {
    if (embed) {
      const root = el.closest('.sp') as HTMLElement | null
      const rootTop = root ? root.getBoundingClientRect().top : 0
      setAnchorY(Math.max(0, el.getBoundingClientRect().top - rootTop - 40))
    }
    setOpen(i)
  }

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + piles.length) % piles.length)),
    [piles.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, step])

  const current = open === null ? null : piles[open]

  return (
    <>
      <ul className="sp-grid sp-protect" onContextMenu={(e) => e.preventDefault()}>
        {piles.map((p, i) => (
          <li key={p.id} className="sp-card">
            <button type="button" className="sp-card-btn" onClick={(e) => openAt(i, e.currentTarget)} aria-label={`Open seed pile ${p.dlite}`}>
              {p.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumb(p.src)} alt={p.alt} loading="lazy" decoding="async" draggable={false} />
              ) : (
                <div className="sp-placeholder" aria-hidden="true" />
              )}
              <span className="sp-dlite">{p.dlite}</span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          className={embed ? 'sp-lightbox sp-lightbox-embed' : 'sp-lightbox'}
          role="dialog"
          aria-modal="true"
          aria-label={`Seed pile ${current.dlite}`}
          onClick={() => setOpen(null)}
        >
          <figure className="sp-protect" style={embed ? { marginTop: anchorY } : undefined} onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
            {current.src && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.src} alt={current.alt} draggable={false} />
            )}
            <figcaption>
              <span className="sp-dlite">DLITE {current.dlite}</span>
              <span className="sp-muted">
                {(open ?? 0) + 1} of {piles.length}
              </span>
              {current.notes && <span>{current.notes}</span>}
            </figcaption>
            <div className="sp-lightbox-nav">
              <button type="button" onClick={() => step(-1)} aria-label="Previous seed pile">
                ←
              </button>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close">
                Close
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next seed pile">
                →
              </button>
            </div>
          </figure>
        </div>
      )}
    </>
  )
}
