'use client'

import React, { useEffect, useState } from 'react'

/** Bearskin time: relatives arrive at their own time, usually about 15 minutes late. */
const BEARSKIN_OFFSET_MS = 15 * 60 * 1000
const SYNODIC_DAYS = 29.530588853
// A known new moon: 6 January 2000, 18:14 UTC.
const NEW_MOON_EPOCH = Date.UTC(2000, 0, 6, 18, 14)

function moonPhase(t: number) {
  const age = (((t - NEW_MOON_EPOCH) / 86400000) % SYNODIC_DAYS + SYNODIC_DAYS) % SYNODIC_DAYS
  const fraction = age / SYNODIC_DAYS
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100)
  const names = [
    'New moon',
    'Waxing crescent',
    'First quarter',
    'Waxing gibbous',
    'Full moon',
    'Waning gibbous',
    'Last quarter',
    'Waning crescent',
  ]
  const name = names[Math.round(fraction * 8) % 8]
  return { age, fraction, illumination, name }
}

function dlite(t: number) {
  const d = new Date(t - BEARSKIN_OFFSET_MS)
  const pad = (n: number, w = 2) => String(n).padStart(w, '0')
  const micro = pad(d.getUTCMilliseconds(), 3) + pad(Math.floor((performance.now() % 1) * 10000), 4)
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}.${micro}`
}

export function DliteClock() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    let frame = 0
    const tick = () => {
      setNow(Date.now())
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [])

  if (now === null) return <div className="sp-clock" aria-hidden="true" />

  const moon = moonPhase(now)
  // Lit part of the moon: the outer limb plus the terminator, an ellipse whose width follows the phase.
  const c = Math.cos(2 * Math.PI * moon.fraction)
  const r = 48
  const lit = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${Math.abs(c) * r},${r} 0 0 ${c > 0 ? 0 : 1} 0,${-r} Z`

  return (
    <div className="sp-clock" role="timer" aria-live="off">
      <svg className="sp-moon" viewBox="-50 -50 100 100" aria-hidden="true">
        <circle r={r} fill="#1a1420" stroke="#3a2d40" />
        <path d={lit} fill="#f4e9f0" transform={moon.fraction > 0.5 ? 'scale(-1 1)' : undefined} />
      </svg>
      <div>
        <p className="sp-clock-label">Dynamical Lunar Indigenous Time, now</p>
        <p className="sp-clock-time">{dlite(now)}</p>
        <p className="sp-clock-note">
          {moon.name}, {moon.illumination}% lit, day {moon.age.toFixed(1)} of the lunar cycle. Running about 15
          minutes behind Earth clocks, in Bearskin time.
        </p>
      </div>
    </div>
  )
}
