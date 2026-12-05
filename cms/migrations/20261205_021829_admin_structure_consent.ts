import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { sectionName, textSections } from '../../lib/text-sections'

const moves: [string, string][] = [
  ['privacy', 'legal.docs.privacy-policy'],
  ['cookiePolicy', 'legal.docs.cookie-policy'],
]

type Row = { id: number; section: string; content: Record<string, unknown> | string | null }

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_media_area" AS ENUM('home', 'story', 'certifications', 'wines', 'news', 'unused');
  CREATE TYPE "public"."enum_consent_records_choice" AS ENUM('all', 'essential', 'custom');
  CREATE TABLE "consent_records" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"choice" "enum_consent_records_choice" NOT NULL,
  	"analytics" boolean,
  	"marketing" boolean,
  	"locale" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "media" ADD COLUMN "area" "enum_media_area" DEFAULT 'unused';
  ALTER TABLE "media" ADD COLUMN "used_in" varchar DEFAULT 'Not used on the website / Nefolosită pe site';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "consent_records_id" integer;
  CREATE INDEX "consent_records_updated_at_idx" ON "consent_records" USING btree ("updated_at");
  CREATE INDEX "consent_records_created_at_idx" ON "consent_records" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_consent_records_fk" FOREIGN KEY ("consent_records_id") REFERENCES "public"."consent_records"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_consent_records_id_idx" ON "payload_locked_documents_rels" USING btree ("consent_records_id");`)

  const rows = async () => (await db.execute(sql`SELECT "id", "section", "content" FROM "site_texts"`)) as unknown as { rows: Row[] }
  const parse = (c: Row['content']) => (typeof c === 'string' ? JSON.parse(c) : (c ?? {})) as Record<string, unknown>
  let current = (await rows()).rows
  const legal = current.find((r) => r.section === 'legal')
  if (legal) {
    const content = parse(legal.content)
    for (const [section, prefix] of moves) {
      const moved: Record<string, unknown> = {}
      for (const key of Object.keys(content)) {
        if (key === prefix || key.startsWith(`${prefix}.`)) {
          moved[key] = content[key]
          delete content[key]
        }
      }
      if (!current.some((r) => r.section === section)) {
        await db.execute(sql`INSERT INTO "site_texts" ("name", "section", "order", "content", "missing") VALUES (${section}, ${section}, 0, ${JSON.stringify(moved)}::jsonb, 0)`)
      }
    }
    await db.execute(sql`UPDATE "site_texts" SET "content" = ${JSON.stringify(content)}::jsonb WHERE "id" = ${legal.id}`)
  }
  current = (await rows()).rows
  for (const [i, s] of textSections.entries()) {
    await db.execute(sql`UPDATE "site_texts" SET "name" = ${sectionName(s, i)}, "order" = ${i + 1} WHERE "section" = ${s.id}`)
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "consent_records" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "consent_records" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_consent_records_fk";
  
  DROP INDEX "payload_locked_documents_rels_consent_records_id_idx";
  ALTER TABLE "media" DROP COLUMN "area";
  ALTER TABLE "media" DROP COLUMN "used_in";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "consent_records_id";
  DROP TYPE "public"."enum_media_area";
  DROP TYPE "public"."enum_consent_records_choice";`)
}
