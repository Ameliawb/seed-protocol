import type { CollectionConfig } from 'payload'

/**
 * Seed Bank Directory.
 * Collectors (and anyone) can submit a seed bank or heirloom seed society
 * from the public page. Submissions arrive as "pending" and only appear
 * on the site once the artist approves them in the admin panel.
 */
export const SeedBanks: CollectionConfig = {
  slug: 'seed-banks',
  labels: { singular: 'Seed Bank', plural: 'Seed Bank Directory' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'region', 'kind', 'status', 'contributedBy'],
    description:
      'Seed banks, heirloom seed societies and seed keepers contributed by Seed Protocol collectors. Approve a submission by setting its status to Published.',
  },
  access: {
    // Anyone can read published entries; logged-in editors see everything.
    read: ({ req }) => (req.user ? true : { status: { equals: 'published' } }),
    // Public submissions are allowed (they land as pending).
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // Public (logged-out) submissions are always pending review.
        if (operation === 'create' && !req.user) {
          return { ...data, status: 'pending' }
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'kind',
      type: 'select',
      defaultValue: 'seed-bank',
      options: [
        { label: 'Seed bank', value: 'seed-bank' },
        { label: 'Heirloom seed society', value: 'heirloom-society' },
        { label: 'Indigenous seed keepers', value: 'indigenous-seed-keepers' },
        { label: 'Seed library', value: 'seed-library' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'region', type: 'text', admin: { description: 'City, state or territory' } },
        { name: 'country', type: 'text' },
      ],
    },
    { name: 'website', type: 'text' },
    {
      name: 'story',
      type: 'textarea',
      admin: { description: 'What they protect, and how you engaged with them.' },
    },
    {
      name: 'contributedBy',
      type: 'text',
      admin: { description: 'Collector name or handle (optional).' },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      required: true,
      options: [
        { label: 'Pending review', value: 'pending' },
        { label: 'Published', value: 'published' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}
