import { MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "site_texts" AS t SET "content" = t."content" - (
    SELECT array_agg(k) FROM jsonb_object_keys(t."content") AS k WHERE k ~ '^(cert[.]lead|land[.](title|text|gallery))([.]|$)')
    WHERE t."content" IS NOT NULL AND EXISTS (
      SELECT 1 FROM jsonb_object_keys(t."content") AS k WHERE k ~ '^(cert[.]lead|land[.](title|text|gallery))([.]|$)');`)
}

export async function down(): Promise<void> {}
