import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { SeedBanks } from './collections/SeedBanks'
import { Variations } from './collections/Variations'
import { Project } from './globals/Project'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Seed Protocol' },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Variations, SeedBanks, Media, Users],
  globals: [Project],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  // Local: SQLite file. Production (Vercel): set DATABASE_URL to a Postgres URL (e.g. Neon).
  db: (process.env.DATABASE_URL || '').startsWith('postgres')
    ? postgresAdapter({
        pool: { connectionString: process.env.DATABASE_URL },
        // Runs on production startup (Vercel): creates tables, then loads the page text.
        prodMigrations: migrations,
      })
    : sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./seed-protocol.db' } }),
  sharp,
  plugins: [
    // Production images live in Vercel Blob, not in the public repo. Vercel sets the token
    // when a Blob store is connected to the project; locally, files stay on disk.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Keep the database columns the same with or without a token, so migrations match production.
      alwaysInsertFields: true,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
