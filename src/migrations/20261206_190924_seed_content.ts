import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

import { projectContent, seedPiles } from '../seed/content'

/** Loads the page text, collaborators and the 100 seed piles on first deploy. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'project', req, data: projectContent })
  for (const data of seedPiles) {
    const existing = await payload.find({ collection: 'variations', where: { dlite: { equals: data.dlite } }, req })
    if (existing.totalDocs === 0) await payload.create({ collection: 'variations', req, data })
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({
    collection: 'variations',
    where: { dlite: { in: seedPiles.map((p) => p.dlite) } },
    req,
  })
}
