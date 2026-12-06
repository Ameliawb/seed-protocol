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
      name: 'support',
      label: 'Seed keepers to support',
      type: 'textarea',
      admin: { description: 'A shout-out to seed keepers people can donate to. Not listed as collaborators.' },
    },
    { name: 'supportUrl', label: 'Donation link', type: 'text' },
    {
      name: 'collaborators',
      type: 'array',
      admin: { description: 'People and organizations to thank on the page.' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text' },
        { name: 'note', type: 'textarea' },
        { name: 'url', type: 'text' },
      ],
    },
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
