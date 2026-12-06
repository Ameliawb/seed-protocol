import type { CollectionConfig } from 'payload'

/**
 * The 100 seed-pile variations. Each has its own DLITE
 * (Dynamical Lunar Indigenous Time) number.
 */
export const Variations: CollectionConfig = {
  slug: 'variations',
  labels: { singular: 'Seed Variation', plural: 'Seed Variations' },
  admin: {
    useAsTitle: 'dlite',
    defaultColumns: ['edition', 'dlite', 'image'],
    description: 'One entry per hand-colored seed pile in the edition of 100.',
  },
  defaultSort: 'edition',
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'dlite',
      label: 'DLITE number',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'Dynamical Lunar Indigenous Time, e.g. 43:28:22.0004124' },
    },
    {
      name: 'edition',
      label: 'Edition number (1–100)',
      type: 'number',
      min: 1,
      max: 100,
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'imageUrl',
      label: 'Image URL (if hosted elsewhere)',
      type: 'text',
      admin: { description: 'Used when no image is uploaded, e.g. a Feral File or Squarespace image.' },
    },
    {
      name: 'patternNotes',
      type: 'textarea',
      admin: { description: 'The hand-drawn patterns: beading, textile, or mutation.' },
    },
    { name: 'featuredFeralFile', label: 'Feral File link', type: 'text' },
  ],
}
