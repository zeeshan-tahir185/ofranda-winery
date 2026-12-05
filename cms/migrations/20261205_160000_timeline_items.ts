import { randomBytes } from 'crypto'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import en from '../../lib/dict/en'
import ro from '../../lib/dict/ro'
import fr from '../../lib/dict/fr'
import de from '../../lib/dict/de'
import ru from '../../lib/dict/ru'
import { applyTexts, langs, type TextContent } from '../../lib/textmap'

const dicts = { ro, en, fr, de, ru }

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_texts_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"text_ro" varchar,
  	"text_en" varchar,
  	"text_fr" varchar,
  	"text_de" varchar,
  	"text_ru" varchar
  );
  
  ALTER TABLE "site_texts_timeline_items" ADD CONSTRAINT "site_texts_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_texts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_texts_timeline_items_order_idx" ON "site_texts_timeline_items" USING btree ("_order");
  CREATE INDEX "site_texts_timeline_items_parent_id_idx" ON "site_texts_timeline_items" USING btree ("_parent_id");`)

  for (const section of ['people', 'story'] as const) {
    const found = await db.execute(sql`SELECT "id", "content" FROM "site_texts" WHERE "section" = ${section}`)
    const row = (found.rows as { id: number; content: TextContent | null }[])[0]
    if (!row) continue
    const merged = Object.fromEntries(langs.map((lang) => [lang, applyTexts(dicts[lang], row.content ?? {}, lang)[section].timeline]))
    for (const [i, item] of merged.en.entries()) {
      const text = (lang: (typeof langs)[number]) => merged[lang][i]?.text ?? ''
      await db.execute(sql`INSERT INTO "site_texts_timeline_items" ("_order", "_parent_id", "id", "year", "text_ro", "text_en", "text_fr", "text_de", "text_ru") VALUES (${i + 1}, ${row.id}, ${randomBytes(12).toString('hex')}, ${merged.ro[i]?.year ?? item.year}, ${text('ro')}, ${text('en')}, ${text('fr')}, ${text('de')}, ${text('ru')})`)
    }
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_texts_timeline_items" CASCADE;`)
}
