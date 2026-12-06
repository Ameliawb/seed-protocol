/**
 * Loads the Seed Protocol page text, collaborators and the 100 seed piles.
 * Run with: npm run seed. Seed banks are left empty on purpose: they come from collectors.
 */
import { getPayload } from 'payload'
import config from '../payload.config'
import { projectContent, seedPiles } from './content'

const payload = await getPayload({ config: await config })

await payload.updateGlobal({ slug: 'project', data: projectContent })

for (const data of seedPiles) {
  const existing = await payload.find({ collection: 'variations', where: { dlite: { equals: data.dlite } } })
  if (existing.totalDocs === 0) await payload.create({ collection: 'variations', data })
}

console.log('Seed Protocol content loaded.')
process.exit(0)
