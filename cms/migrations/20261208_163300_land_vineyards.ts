import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

const shift = (by: number, from: number) => sql`
  UPDATE "site_texts" AS t SET "content" = (
    SELECT jsonb_object_agg(
      CASE WHEN e.k ~ '^land[.]facts[.][0-9]+[.]' AND split_part(e.k, '.', 3)::int >= ${from}
        THEN 'land.facts.' || (split_part(e.k, '.', 3)::int + ${by}) || substr(e.k, length('land.facts.' || split_part(e.k, '.', 3)) + 1)
        ELSE e.k END, e.v)
    FROM jsonb_each(t."content") AS e(k, v))
  WHERE t."content" IS NOT NULL AND EXISTS (SELECT 1 FROM jsonb_object_keys(t."content") AS k WHERE k LIKE 'land.facts.%');`

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(shift(1, 0))
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "site_texts" AS t SET "content" = t."content" - (SELECT array_agg(k) FROM jsonb_object_keys(t."content") AS k WHERE k LIKE 'land.facts.0.%')
    WHERE t."content" IS NOT NULL AND EXISTS (SELECT 1 FROM jsonb_object_keys(t."content") AS k WHERE k LIKE 'land.facts.0.%');`)
  await db.execute(shift(-1, 1))
}
