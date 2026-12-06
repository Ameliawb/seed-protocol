'use client'

import React, { useState } from 'react'

/** Public form that posts to Payload's REST API (/api/seed-banks). */
export function SubmitSeedBank() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const form = new FormData(e.currentTarget)
    const body = Object.fromEntries(form.entries())
    try {
      const res = await fetch('/api/seed-banks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('done')
      e.currentTarget?.reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="sp-thanks">
        Thank you. Your entry was sent for review and will appear here once it is approved.
      </p>
    )
  }

  return (
    <form className="sp-form" onSubmit={onSubmit}>
      <h3>Add to the directory</h3>
      <p className="sp-muted">
        Anyone can contribute: a seed bank, seed keepers, a seed library, a seed seller or a seed project you
        care about. Collectors, tell us which group you engaged with.
      </p>
      <label>
        Name<input name="name" required />
      </label>
      <label>
        Type
        <select name="kind" defaultValue="seed-bank">
          <option value="seed-bank">Seed bank</option>
          <option value="heirloom-society">Heirloom seed society</option>
          <option value="indigenous-seed-keepers">Indigenous seed keepers</option>
          <option value="seed-library">Seed library</option>
          <option value="seed-seller">Seed seller</option>
          <option value="seed-project">Seed project</option>
          <option value="other">Other</option>
        </select>
      </label>
      <div className="sp-row">
        <label>
          City or region<input name="region" />
        </label>
        <label>
          Country<input name="country" />
        </label>
      </div>
      <label>
        Website<input name="website" type="url" placeholder="https://" />
      </label>
      <label>
        What they grow, protect or share, and how you connected with them
        <textarea name="story" rows={3} />
      </label>
      <label>
        Your name or handle (optional)<input name="contributedBy" />
      </label>
      <label>
        I am a
        <select name="contributorRole" defaultValue="community">
          <option value="community">Community member</option>
          <option value="collector">Seed Protocol collector</option>
        </select>
      </label>
      <button type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Submit for review'}
      </button>
      {state === 'error' && <p className="sp-error">Something went wrong. Please try again.</p>}
    </form>
  )
}
