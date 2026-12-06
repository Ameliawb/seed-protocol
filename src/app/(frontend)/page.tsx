import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { DliteClock } from './DliteClock'
import { EmbedResizer } from './EmbedResizer'
import { SeedGallery } from './SeedGallery'
import { SubmitSeedBank } from './SubmitSeedBank'
import './styles.css'

export const dynamic = 'force-dynamic'

const KIND_LABELS: Record<string, string> = {
  'seed-bank': 'Seed bank',
  'heirloom-society': 'Heirloom seed society',
  'indigenous-seed-keepers': 'Indigenous seed keepers',
  'seed-library': 'Seed library',
  'seed-seller': 'Seed seller',
  'seed-project': 'Seed project',
  other: 'Other',
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

/**
 * The Seed Protocol page. Add ?embed=1 when placing it in an iframe on studioamelia.com:
 * the header, title and intro are hidden (the Squarespace page already has them) and the
 * page tells the parent page its height so the iframe can grow to fit.
 */
export default async function SeedProtocolPage({ searchParams }: Props) {
  const embedParam = (await searchParams).embed
  const embed = embedParam === '1' || embedParam === 'full'
  const showText = !embed || embedParam === 'full'
  const payload = await getPayload({ config: await config })

  const [project, variations, seedBanks] = await Promise.all([
    payload.findGlobal({ slug: 'project' }),
    payload.find({ collection: 'variations', sort: 'dlite', limit: 200, depth: 1 }),
    payload.find({
      collection: 'seed-banks',
      where: { status: { equals: 'published' } },
      sort: 'region',
      limit: 500,
      overrideAccess: false,
    }),
  ])

  return (
    <main className={embed ? 'sp sp-embed' : 'sp'}>
      {embed && <EmbedResizer />}
      {!embed && (
        <>
          <header className="sp-topbar">
            <a href="https://www.studioamelia.com">Amelia Winger-Bearskin</a>
          </header>
          <div
            className="sp-banner"
            style={project.heroImageUrl ? { backgroundImage: `url(${project.heroImageUrl})` } : undefined}
          >
            <h1>{project.title}</h1>
          </div>
        </>
      )}
      {showText && (
        <>
          <header className="sp-hero">
            {project.subtitle && <p className="sp-subtitle">{project.subtitle}</p>}
            {project.intro &&
              project.intro
                .split(/\n\s*\n/)
                .filter((para) => para.trim())
                .map((para, i) => (
                  <p key={i} className="sp-lead">
                    {para.trim()}
                  </p>
                ))}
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
        </>
      )}

      <section>
        <DliteClock />
      </section>

      {showText && (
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
      )}

      <section>
        <h2>The seed piles</h2>
        <p className="sp-muted">
          {variations.totalDocs} of 100 variations catalogued. Each carries its own DLITE number. Select one to see
          it up close.
        </p>
        <SeedGallery
          embed={embed}
          piles={variations.docs.map((v) => {
            const img = typeof v.image === 'object' && v.image ? v.image : null
            return {
              id: v.id,
              dlite: v.dlite,
              src: img?.url || v.imageUrl,
              alt: img?.alt || `Seed pile, DLITE ${v.dlite}`,
              notes: v.patternNotes,
            }
          })}
        />
      </section>

      <section>
        <h2>Seed Bank Directory</h2>
        {project.invitation && <p>{project.invitation}</p>}
        {project.support && (
          <aside className="sp-support">
            <p>
              {project.support}{' '}
              {project.supportUrl && (
                <a href={project.supportUrl} target="_blank" rel="noopener noreferrer">
                  Donate ↗
                </a>
              )}
            </p>
          </aside>
        )}
        {seedBanks.docs.length === 0 ? (
          <p className="sp-muted">Nothing published yet. Be the first to add a seed bank, seed seller or seed project below.</p>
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
                {(b.contributedBy || b.contributorRole === 'collector') && (
                  <p className="sp-muted">
                    Added by {b.contributedBy || 'a collector'}
                    {b.contributedBy && b.contributorRole === 'collector' ? ', Seed Protocol collector' : ''}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
        <SubmitSeedBank />
      </section>

      {project.collaborators && project.collaborators.length > 0 && (
        <section>
          <h2>Collaborators</h2>
          <ul className="sp-collab">
            {project.collaborators.map((c) => (
              <li key={c.id}>
                <h3>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      {c.name}
                    </a>
                  ) : (
                    c.name
                  )}
                </h3>
                {c.role && <p className="sp-muted">{c.role}</p>}
                {c.note && <p>{c.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="sp-footer">
        <p>
          Seed pile images © Amelia Winger-Bearskin. All rights reserved; not licensed for download or
          reuse. The editions live on Feral File. Content managed with Payload.
        </p>
      </footer>
    </main>
  )
}
