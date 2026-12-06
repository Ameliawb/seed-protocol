import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/** Loads the Seed Protocol page text and the title variation on first deploy. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({
    slug: 'project',
    req,
  data: {
    title: 'Seed Protocol',
    subtitle: 'Dynamical Lunar Indigenous Time (DLITE) 43:28:22.0004124',
    heroImageUrl:
      'https://images.squarespace-cdn.com/content/v1/606a19bd66650222fae685ef/c0efef28-08d9-43c7-ad9f-5fbd42fec086/sp64.jpg?format=2500w',
    intro:
      'An ongoing artwork inspired by seeds and their caretakers. The edition is an image of an identical pile of corn seeds, colored by the artist in 100 variations and wrapped in hand-drawn patterns. As still life, the seed piles imagine what the future seven generations of corn seeds might look like, suggesting textile and beading patterns or more alien mutations.',
    threeSisters:
      'Corn is one of the "three sisters" (corn, beans, and squash) according to the knowledge of the Haudenosaunee people. The three sisters are grown together, giving nutrients, shade, and support. The "seven generations" concept reminds us that our current knowledge is built on that of the seven generations before us, and that we must make good decisions for our descendants seven generations in the future.',
    dliteExplainer:
      "Each seed pile variation has a unique DLITE (Dynamical Lunar Indigenous Time) number, riffing on the Terrestrial Dynamical Time that NASA uses as a timestamp for celestial voyages. The future imagined for these seeds draws on the celestial storytelling of the Seneca-Cayuga, NASA's Project Artemis, and the work of plant molecular biologists Robert Ferl and Anna-Lisa Paul at the University of Florida Space Plant Lab.",
    invitation:
      'Collectors play an active role in shaping the project by engaging with a local seed bank or heirloom seed society and adding it to this Seed Bank Directory.',
    links: [
      { label: 'View at Feral File', url: 'https://feralfile.com/artworks/amelia-winger-bearskin-0sv?fromExhibition=chain-reaction-tan' },
      { label: 'Chain Reaction, curated by Christiane Paul', url: 'https://feralfile.com/exhibitions/chain-reaction-tan' },
      { label: 'seedprotocol.space', url: 'https://seedprotocol.space' },
      { label: 'studioamelia.com', url: 'https://www.studioamelia.com/seed-protocol' },
    ],
  },
  })
  const variations = [
    { dlite: '43:28:22.0004124', patternNotes: 'The title variation of the edition.' },
    {
      dlite: '44:28:42.0001715',
      imageUrl: '/seeds/sp42.jpg',
      patternNotes: 'Seeds wrapped in hand-drawn rose, umber and violet bands, resting on crumpled pink foil.',
    },
    {
      dlite: '44:28:56.0001715',
      imageUrl: '/seeds/sp56.jpg',
      patternNotes: 'Glazed pale-celadon seeds with a few coral strays, on violet stone.',
    },
    {
      dlite: '44:28:84.0001715',
      imageUrl: '/seeds/sp84.jpg',
      patternNotes: 'Cobalt seeds mutating into chrome, on dark scratched leather.',
    },
  ]
  for (const data of variations) {
    const existing = await payload.find({ collection: 'variations', where: { dlite: { equals: data.dlite } }, req })
    if (existing.totalDocs === 0) await payload.create({ collection: 'variations', req, data })
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({
    collection: 'variations',
    where: {
      dlite: { in: ['43:28:22.0004124', '44:28:42.0001715', '44:28:56.0001715', '44:28:84.0001715'] },
    },
    req,
  })
}
