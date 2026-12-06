import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { SubmitSeedBank } from './SubmitSeedBank'
import './styles.css'

export const dynamic = 'force-dynamic'

const KIND_LABELS: Record<string, string> = {
  'seed-bank': 'Seed bank',
  'heirloom-society': 'Heirloom seed society',
  'indigenous-seed-keepers': 'Indigenous seed keepers',
  'seed-library': 'Seed library',
  other: 'Other',
}

export default async function SeedProtocolPage() {
  const payload = await getPayload({ config: await config })

  const [project, variations, seedBanks] = await Promise.all([
    payload.findGlobal({ slug: 'project' }),
    payload.find({ collection: 'variations', sort: 'edition', limit: 100, depth: 1 }),
    payload.find({
      collection: 'seed-banks',
      where: { status: { equals: 'published' } },
      sort: 'region',
      limit: 500,
      overrideAccess: false,
    }),
  ])

  return (
    <main className="sp">
      <header className="sp-topbar">
        <a href="https://www.studioamelia.com">Amelia Winger-Bearskin</a>
      </header>
      <div
        className="sp-banner"
        style={project.heroImageUrl ? { backgroundImage: `url(${project.heroImageUrl})` } : undefined}
      >
        <h1>{project.title}</h1>
      </div>
      <header className="sp-hero">
        {project.subtitle && <p className="sp-subtitle">{project.subtitle}</p>}
        {project.intro && <p className="sp-lead">{project.intro}</p>}
        {project.links && project.links.length > 0 && (
          <nav className="sp-links">
            {project.links.map((l) => (
              <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </nav>
        )}
      </header>

      <section className="sp-two">
        {project.threeSisters && (
          <div>
            <h2>Three sisters, seven generations</h2>
            <p>{project.threeSisters}</p>
          </div>
        )}
        {project.dliteExplainer && (
          <div>
            <h2>Dynamical Lunar Indigenous Time</h2>
            <p>{project.dliteExplainer}</p>
          </div>
        )}
      </section>

      <section>
        <h2>The seed piles</h2>
        <p className="sp-muted">
          {variations.totalDocs} of 100 variations catalogued. Each carries its own DLITE number.
        </p>
        <ul className="sp-grid">
          {variations.docs.map((v) => {
            const img = typeof v.image === 'object' && v.image ? v.image : null
            const src = img?.url || v.imageUrl
            return (
              <li key={v.id} className="sp-card">
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt={img?.alt || `Seed pile, DLITE ${v.dlite}`} />
                ) : (
                  <div className="sp-placeholder" aria-hidden="true" />
                )}
                <p className="sp-dlite">DLITE {v.dlite}</p>
                {v.edition && <p className="sp-muted">Edition {v.edition} / 100</p>}
                {v.patternNotes && <p>{v.patternNotes}</p>}
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2>Seed Bank Directory</h2>
        {project.invitation && <p>{project.invitation}</p>}
        {seedBanks.docs.length === 0 ? (
          <p className="sp-muted">No seed banks published yet. Be the first to add one below.</p>
        ) : (
          <ul className="sp-directory">
            {seedBanks.docs.map((b) => (
              <li key={b.id}>
                <h3>
                  {b.website ? (
                    <a href={b.website} target="_blank" rel="noopener noreferrer">
                      {b.name}
                    </a>
                  ) : (
                    b.name
                  )}
                </h3>
                <p className="sp-muted">
                  {[KIND_LABELS[b.kind || 'other'], b.region, b.country].filter(Boolean).join(' · ')}
                </p>
                {b.story && <p>{b.story}</p>}
                {b.contributedBy && <p className="sp-muted">Added by {b.contributedBy}</p>}
              </li>
            ))}
          </ul>
        )}
        <SubmitSeedBank />
      </section>

      <footer className="sp-footer">
        <p>
          Content managed with Payload. Collectors submit seed banks here; the artist reviews them
          in the admin panel before they appear.
        </p>
      </footer>
    </main>
  )
}
