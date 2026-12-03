import path from 'path'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

const categories = [
  { key: 'winery', ro: 'Crama', en: 'Winery', fr: 'Domaine', de: 'Weingut', ru: 'Усадьба' },
  { key: 'certification', ro: 'Certificare', en: 'Certification', fr: 'Certification', de: 'Zertifizierung', ru: 'Сертификация' },
  { key: 'events', ro: 'Evenimente', en: 'Events', fr: 'Événements', de: 'Veranstaltungen', ru: 'События' },
  { key: 'press', ro: 'Presă', en: 'Press', fr: 'Presse', de: 'Presse', ru: 'Пресса' },
]

const single: [string, string, string][] = [
  ['hero', 'hero_video_id', 'hero.mp4'],
  ['hero', 'hero_mobile_video_id', 'hero-mobile.mp4'],
  ['hero', 'hero_photo_id', 'hero-poster.jpg'],
  ['philosophy', 'philosophy_photo_id', 'philo-reeds.jpg'],
  ['land', 'land_photo_id', 'land-rows.jpg'],
  ['story', 'story_hero_id', 'harvest.jpg'],
  ['story', 'founder_photo_id', 'story-cellar.jpg'],
  ['story', 'founder_photo_small_id', 'story-vineyard.jpg'],
  ['certPage', 'cert_page_hero_id', 'earth-poster.jpg'],
]

const lists: [string, string, string[]][] = [
  ['people', 'slides', ['harvest.jpg', 'hands-grapes.jpg', 'basket.jpg', 'vineyard.jpg', 'clusters.jpg']],
  ['process', 'mosaic', ['hands-grapes.jpg', 'basket.jpg', 'harvest.jpg', 'aerial.jpg', 'sunrise.jpg', 'clusters.jpg']],
]

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_texts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "news_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name_text_ro" varchar,
  	"name_text_en" varchar,
  	"name_text_fr" varchar,
  	"name_text_de" varchar,
  	"name_text_ru" varchar,
  	"order" numeric DEFAULT 10,
  	"list_title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "posts" ALTER COLUMN "category" DROP DEFAULT;
  ALTER TABLE "posts" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "site_texts" ADD COLUMN "hero_video_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "hero_mobile_video_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "hero_photo_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "philosophy_photo_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "land_video_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "land_photo_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "story_hero_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "founder_photo_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "founder_photo_small_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "cert_page_hero_id" integer;
  ALTER TABLE "posts" ADD COLUMN "tag_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "news_categories_id" integer;
  ALTER TABLE "site_texts_rels" ADD CONSTRAINT "site_texts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_texts_rels" ADD CONSTRAINT "site_texts_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_texts_rels_order_idx" ON "site_texts_rels" USING btree ("order");
  CREATE INDEX "site_texts_rels_parent_idx" ON "site_texts_rels" USING btree ("parent_id");
  CREATE INDEX "site_texts_rels_path_idx" ON "site_texts_rels" USING btree ("path");
  CREATE INDEX "site_texts_rels_media_id_idx" ON "site_texts_rels" USING btree ("media_id");
  CREATE INDEX "news_categories_updated_at_idx" ON "news_categories" USING btree ("updated_at");
  CREATE INDEX "news_categories_created_at_idx" ON "news_categories" USING btree ("created_at");
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("hero_mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_hero_photo_id_media_id_fk" FOREIGN KEY ("hero_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_philosophy_photo_id_media_id_fk" FOREIGN KEY ("philosophy_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_land_video_id_media_id_fk" FOREIGN KEY ("land_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_land_photo_id_media_id_fk" FOREIGN KEY ("land_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_story_hero_id_media_id_fk" FOREIGN KEY ("story_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_founder_photo_id_media_id_fk" FOREIGN KEY ("founder_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_founder_photo_small_id_media_id_fk" FOREIGN KEY ("founder_photo_small_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_cert_page_hero_id_media_id_fk" FOREIGN KEY ("cert_page_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_tag_id_news_categories_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."news_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_categories_fk" FOREIGN KEY ("news_categories_id") REFERENCES "public"."news_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_texts_hero_video_idx" ON "site_texts" USING btree ("hero_video_id");
  CREATE INDEX "site_texts_hero_mobile_video_idx" ON "site_texts" USING btree ("hero_mobile_video_id");
  CREATE INDEX "site_texts_hero_photo_idx" ON "site_texts" USING btree ("hero_photo_id");
  CREATE INDEX "site_texts_philosophy_photo_idx" ON "site_texts" USING btree ("philosophy_photo_id");
  CREATE INDEX "site_texts_land_video_idx" ON "site_texts" USING btree ("land_video_id");
  CREATE INDEX "site_texts_land_photo_idx" ON "site_texts" USING btree ("land_photo_id");
  CREATE INDEX "site_texts_story_hero_idx" ON "site_texts" USING btree ("story_hero_id");
  CREATE INDEX "site_texts_founder_photo_idx" ON "site_texts" USING btree ("founder_photo_id");
  CREATE INDEX "site_texts_founder_photo_small_idx" ON "site_texts" USING btree ("founder_photo_small_id");
  CREATE INDEX "site_texts_cert_page_hero_idx" ON "site_texts" USING btree ("cert_page_hero_id");
  CREATE INDEX "posts_tag_idx" ON "posts" USING btree ("tag_id");
  CREATE INDEX "payload_locked_documents_rels_news_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("news_categories_id");`)

  for (const [i, c] of categories.entries()) {
    await db.execute(sql`INSERT INTO "news_categories" ("name_text_ro", "name_text_en", "name_text_fr", "name_text_de", "name_text_ru", "order", "list_title") VALUES (${c.ro}, ${c.en}, ${c.fr}, ${c.de}, ${c.ru}, ${i + 1}, ${c.en})`)
    await db.execute(sql`UPDATE "posts" SET "tag_id" = (SELECT "id" FROM "news_categories" WHERE "list_title" = ${c.en}) WHERE "category" = ${c.key}`)
  }

  const media = new Map<string, number>()
  const upload = async (file: string) => {
    if (!media.has(file)) {
      const doc = await payload.create({ collection: 'media', data: {}, filePath: path.resolve(process.cwd(), 'public/media', file), req })
      media.set(file, doc.id as number)
    }
    return media.get(file) as number
  }
  const sectionId = async (section: string) => {
    const found = await db.execute(sql`SELECT "id" FROM "site_texts" WHERE "section" = ${section} LIMIT 1`)
    return (found as unknown as { rows: { id: number }[] }).rows[0]?.id
  }

  for (const [section, column, file] of single) {
    const id = await sectionId(section)
    if (!id) continue
    await db.execute(sql`UPDATE "site_texts" SET ${sql.raw(`"${column}"`)} = ${await upload(file)} WHERE "id" = ${id}`)
  }
  for (const [section, field, files] of lists) {
    const id = await sectionId(section)
    if (!id) continue
    for (const [i, file] of files.entries()) {
      await db.execute(sql`INSERT INTO "site_texts_rels" ("order", "parent_id", "path", "media_id") VALUES (${i + 1}, ${id}, ${field}, ${await upload(file)})`)
    }
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
     ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_hero_video_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_hero_mobile_video_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_hero_photo_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_philosophy_photo_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_land_video_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_land_photo_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_story_hero_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_founder_photo_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_founder_photo_small_id_media_id_fk";
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_cert_page_hero_id_media_id_fk";
  ALTER TABLE "posts" DROP CONSTRAINT "posts_tag_id_news_categories_id_fk";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_news_categories_fk";
  DROP INDEX "site_texts_hero_video_idx";
  DROP INDEX "site_texts_hero_mobile_video_idx";
  DROP INDEX "site_texts_hero_photo_idx";
  DROP INDEX "site_texts_philosophy_photo_idx";
  DROP INDEX "site_texts_land_video_idx";
  DROP INDEX "site_texts_land_photo_idx";
  DROP INDEX "site_texts_story_hero_idx";
  DROP INDEX "site_texts_founder_photo_idx";
  DROP INDEX "site_texts_founder_photo_small_idx";
  DROP INDEX "site_texts_cert_page_hero_idx";
  DROP INDEX "posts_tag_idx";
  DROP INDEX "payload_locked_documents_rels_news_categories_id_idx";
  UPDATE "posts" SET "category" = 'winery' WHERE "category" IS NULL;
  ALTER TABLE "posts" ALTER COLUMN "category" SET DEFAULT 'winery';
  ALTER TABLE "posts" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "site_texts" DROP COLUMN "hero_video_id";
  ALTER TABLE "site_texts" DROP COLUMN "hero_mobile_video_id";
  ALTER TABLE "site_texts" DROP COLUMN "hero_photo_id";
  ALTER TABLE "site_texts" DROP COLUMN "philosophy_photo_id";
  ALTER TABLE "site_texts" DROP COLUMN "land_video_id";
  ALTER TABLE "site_texts" DROP COLUMN "land_photo_id";
  ALTER TABLE "site_texts" DROP COLUMN "story_hero_id";
  ALTER TABLE "site_texts" DROP COLUMN "founder_photo_id";
  ALTER TABLE "site_texts" DROP COLUMN "founder_photo_small_id";
  ALTER TABLE "site_texts" DROP COLUMN "cert_page_hero_id";
  ALTER TABLE "posts" DROP COLUMN "tag_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "news_categories_id";
  DROP TABLE "site_texts_rels" CASCADE;
  DROP TABLE "news_categories" CASCADE;`)
}
