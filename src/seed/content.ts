/**
 * The starting content for the Seed Protocol page.
 * Used by the deploy migration and by `npm run seed`.
 */

export const projectContent = {
  title: 'Seed Protocol',
  subtitle: 'Dynamical Lunar Indigenous Time (DLITE) 43:28:22.0004124',
  heroImageUrl:
    'https://images.squarespace-cdn.com/content/v1/606a19bd66650222fae685ef/c0efef28-08d9-43c7-ad9f-5fbd42fec086/sp64.jpg?format=2500w',
  intro:
    'An ongoing artwork inspired by seeds and their caretakers. The edition is an image of an identical pile of corn seeds, colored by the artist in 100 variations and wrapped in hand-drawn patterns. As still life, the seed piles imagine what the future seven generations of corn seeds might look like, suggesting textile and beading patterns or more alien mutations.',
  threeSisters:
    'Corn is one of the "three sisters" (corn, beans, and squash) according to the knowledge of the Haudenosaunee people. The three sisters are grown together, giving nutrients, shade, and support. The "seven generations" concept reminds us that our current knowledge is built on that of the seven generations before us, and that we must make good decisions for our descendants seven generations in the future.',
  dliteExplainer:
    "Each seed pile variation has a unique DLITE (Dynamical Lunar Indigenous Time) number, riffing on the Terrestrial Dynamical Time that NASA uses as a timestamp for celestial voyages. Indigenous time reminds us that not everyone experiences the same time/space vector on Turtle Island: some relatives come at their own time, which for the Bearskins is usually about 15 minutes late.",
  invitation:
    "Everyone can take part. Collectors engage with a seed bank or heirloom seed society, or donate to the people keeping seeds healthy, resilient, open and sovereign, and add them here. You don't need to own a seed pile to contribute: add the seed banks, seed keepers, seed libraries, seed sellers and seed projects you know, so others can find the seed keepers where they live.",
  support:
    'Looking for somewhere to give? The Friends of Ganondagan in Victor, New York, protect Haudenosaunee seeds and teach the next generation of seed keepers. They are not affiliated with Seed Protocol; they are simply great seed protectors worth supporting.',
  supportUrl: 'https://www.ganondagan.org',
  collaborators: [
    {
      name: 'UF Space Plants Lab',
      role: 'Collaborators and inspiration',
      note: 'Anna-Lisa Paul and Rob Ferl at the University of Florida, who grew the first plants in lunar soil returned by the Apollo astronauts. Their work on how plants can live beyond Earth shaped how Seed Protocol imagines seeds sprouting on the moon.',
      url: 'https://hos.ifas.ufl.edu/spaceplantslab',
    },
    {
      name: 'Christiane Paul',
      role: 'Curator, Chain Reaction on Feral File',
      note: 'Curator of digital art at the Whitney Museum of American Art. Seed Protocol is the second time Amelia has worked with her, after an artport commission.',
      url: 'https://feralfile.com/exhibitions/chain-reaction-tan',
    },
    {
      name: 'Feral File',
      role: 'Exhibition platform',
      note: 'Home of the Chain Reaction exhibition, where the 100 seed piles were released as an edition.',
      url: 'https://feralfile.com/artworks/amelia-winger-bearskin-0sv?fromExhibition=chain-reaction-tan',
    },
  ],
  links: [
    {
      label: 'View at Feral File',
      url: 'https://feralfile.com/artworks/amelia-winger-bearskin-0sv?fromExhibition=chain-reaction-tan',
    },
    { label: 'Chain Reaction, curated by Christiane Paul', url: 'https://feralfile.com/exhibitions/chain-reaction-tan' },
    { label: 'seedprotocol.space', url: 'https://seedprotocol.space' },
    { label: 'studioamelia.com', url: 'https://www.studioamelia.com/seed-protocol' },
  ],
}

/**
 * The 100 seed piles, DLITE 44:28:00.0001715 to 44:28:99.0001715.
 * Images are not in the repo: upload watermarked previews named sp00 to sp99 in the admin
 * (Media) and each one links to its pile automatically.
 */
export const seedPiles = Array.from({ length: 100 }, (_, i) => {
  const n = String(i).padStart(2, '0')
  return { dlite: `44:28:${n}.0001715`, edition: i + 1 }
})
