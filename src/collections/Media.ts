import type { CollectionConfig } from 'payload'

/** DLITE number for a seed-pile file such as sp42.jpg or sp42-preview.jpg. */
export const dliteFromFilename = (filename?: string | null) => {
  const m = filename?.match(/^sp(\d{2})\D/i)
  return m ? `44:28:${m[1]}.0001715` : null
}

/**
 * Images for the site. In production these live in private Vercel Blob storage, not in the
 * public GitHub repo. Upload watermarked web previews here, never the original NFT files.
 * A file named spNN... is linked automatically to seed pile NN.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    description:
      'Upload web previews only (never the original NFT files). Files named sp00 to sp99 are linked to their seed pile automatically.',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: { description: 'Filled in automatically for seed piles.' },
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const dlite = dliteFromFilename(data?.filename)
        if (dlite && !data.alt) data.alt = `Seed pile, DLITE ${dlite}`
        return data
      },
    ],
    afterChange: [
      async ({ doc, req, operation }) => {
        if (operation !== 'create') return doc
        const dlite = dliteFromFilename(doc.filename)
        if (!dlite) return doc
        await req.payload.update({
          collection: 'variations',
          where: { dlite: { equals: dlite } },
          data: { image: doc.id },
          req,
        })
        return doc
      },
    ],
  },
}
