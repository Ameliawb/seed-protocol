import * as migration_20261206_190911_initial from './20261206_190911_initial'
import * as migration_20261206_190924_seed_content from './20261206_190924_seed_content'
import * as migration_20261206_202511_public_contributions from './20261206_202511_public_contributions'
import * as migration_20261206_203747_media_storage_fields from './20261206_203747_media_storage_fields'

export const migrations = [
  {
    up: migration_20261206_190911_initial.up,
    down: migration_20261206_190911_initial.down,
    name: '20261206_190911_initial',
  },
  {
    up: migration_20261206_190924_seed_content.up,
    down: migration_20261206_190924_seed_content.down,
    name: '20261206_190924_seed_content',
  },
  {
    up: migration_20261206_202511_public_contributions.up,
    down: migration_20261206_202511_public_contributions.down,
    name: '20261206_202511_public_contributions',
  },
  {
    up: migration_20261206_203747_media_storage_fields.up,
    down: migration_20261206_203747_media_storage_fields.down,
    name: '20261206_203747_media_storage_fields',
  },
]
