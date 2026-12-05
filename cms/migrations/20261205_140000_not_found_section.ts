import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { sectionName, textSections } from '../../lib/text-sections'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  const found = await db.execute(sql`SELECT "id" FROM "site_texts" WHERE "section" = 'notFound'`)
  if (!found.rows.length) {
    await db.execute(sql`INSERT INTO "site_texts" ("name", "section", "order", "content", "missing") VALUES ('notFound', 'notFound', 0, '{}'::jsonb, 0)`)
  }
  for (const [i, s] of textSections.entries()) {
    await db.execute(sql`UPDATE "site_texts" SET "name" = ${sectionName(s, i)}, "order" = ${i + 1} WHERE "section" = ${s.id}`)
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DELETE FROM "site_texts" WHERE "section" = 'notFound'`)
}
