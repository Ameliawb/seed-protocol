import type { GlobalConfig } from 'payload'

/** The project text shown at the top of the page. One editable record. */
export const Project: GlobalConfig = {
  slug: 'project',
  label: 'Project page',
  access: { read: () => true, update: ({ req }) => Boolean(req.user) },
  fields: [
    { name: 'title', type: 'text', required: true, defaultValue: 'Seed Protocol' },
    { name: 'subtitle', type: 'text' },
    {
      name: 'heroImageUrl',
      label: 'Banner image URL',
      type: 'text',
      admin: { description: 'Image behind the title. Defaults to the seed banner on studioamelia.com.' },
    },
    { name: 'intro', type: 'textarea' },
    { name: 'threeSisters', label: 'Three sisters and seven generations', type: 'textarea' },
    { name: 'dliteExplainer', label: 'What DLITE means', type: 'textarea' },
    { name: 'invitation', label: 'Invitation to collectors', type: 'textarea' },
    {
      name: 'links',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
