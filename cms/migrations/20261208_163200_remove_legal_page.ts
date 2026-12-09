import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { sectionName, textSections } from '../../lib/text-sections'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "site_texts" AS f SET "content" = COALESCE(f."content", '{}'::jsonb)
    || COALESCE(jsonb_strip_nulls(jsonb_build_object(
      'footer.responsible.0', l."content" -> 'legal.docs.legal-information.sections.3.heading',
      'footer.responsible.1', l."content" -> 'legal.docs.legal-information.sections.3.body.0')), '{}'::jsonb)
    FROM "site_texts" AS l WHERE f."section" = 'footer' AND l."section" = 'legal';
  UPDATE "site_texts" AS p SET "content" = COALESCE(p."content", '{}'::jsonb)
    || COALESCE(jsonb_strip_nulls(jsonb_build_object('legal.updated', l."content" -> 'legal.updated')), '{}'::jsonb)
    FROM "site_texts" AS l WHERE p."section" = 'privacy' AND l."section" = 'legal';
  DELETE FROM "site_texts" WHERE "section" = 'legal';`)
  for (const [i, s] of textSections.entries()) {
    await db.execute(sql`UPDATE "site_texts" SET "name" = ${sectionName(s, i)}, "order" = ${i + 1} WHERE "section" = ${s.id}`)
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  INSERT INTO "site_texts" ("name", "section", "order", "content", "missing")
    SELECT 'legal', 'legal', 0, '{}'::jsonb, 0 WHERE NOT EXISTS (SELECT 1 FROM "site_texts" WHERE "section" = 'legal');`)
}
