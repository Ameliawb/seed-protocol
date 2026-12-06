import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

import { projectContent } from '../seed/content'

/** Opens the directory to the public: seed sellers, seed projects, and who added each entry. */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_seed_banks_contributor_role" AS ENUM('collector', 'community');
  ALTER TYPE "public"."enum_seed_banks_kind" ADD VALUE 'seed-seller' BEFORE 'other';
  ALTER TYPE "public"."enum_seed_banks_kind" ADD VALUE 'seed-project' BEFORE 'other';
  ALTER TABLE "seed_banks" ADD COLUMN "contributor_role" "enum_seed_banks_contributor_role" DEFAULT 'community';`)

  // Update the invitation text, unless it has already been edited in the admin.
  const project = await payload.findGlobal({ slug: 'project', req })
  if (!project.invitation || project.invitation.startsWith('Collectors play an active role')) {
    await payload.updateGlobal({ slug: 'project', req, data: { invitation: projectContent.invitation } })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "seed_banks" ALTER COLUMN "kind" SET DATA TYPE text;
  ALTER TABLE "seed_banks" ALTER COLUMN "kind" SET DEFAULT 'seed-bank'::text;
  DROP TYPE "public"."enum_seed_banks_kind";
  CREATE TYPE "public"."enum_seed_banks_kind" AS ENUM('seed-bank', 'heirloom-society', 'indigenous-seed-keepers', 'seed-library', 'other');
  ALTER TABLE "seed_banks" ALTER COLUMN "kind" SET DEFAULT 'seed-bank'::"public"."enum_seed_banks_kind";
  ALTER TABLE "seed_banks" ALTER COLUMN "kind" SET DATA TYPE "public"."enum_seed_banks_kind" USING "kind"::"public"."enum_seed_banks_kind";
  ALTER TABLE "seed_banks" DROP COLUMN "contributor_role";
  DROP TYPE "public"."enum_seed_banks_contributor_role";`)
}
