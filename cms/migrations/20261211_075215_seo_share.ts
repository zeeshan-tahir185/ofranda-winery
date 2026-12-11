import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" ADD COLUMN "share_image_id" integer;
  ALTER TABLE "posts" ADD COLUMN "seo_title_ro" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_title_en" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_title_fr" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_title_de" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_title_ru" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_description_ro" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_description_en" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_description_fr" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_description_de" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_description_ru" varchar;
  ALTER TABLE "posts" ADD COLUMN "share_image_id" integer;
  ALTER TABLE "wines" ADD CONSTRAINT "wines_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "wines_share_image_idx" ON "wines" USING btree ("share_image_id");
  CREATE INDEX "posts_share_image_idx" ON "posts" USING btree ("share_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" DROP CONSTRAINT "wines_share_image_id_media_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_share_image_id_media_id_fk";
  
  DROP INDEX "wines_share_image_idx";
  DROP INDEX "posts_share_image_idx";
  ALTER TABLE "wines" DROP COLUMN "share_image_id";
  ALTER TABLE "posts" DROP COLUMN "seo_title_ro";
  ALTER TABLE "posts" DROP COLUMN "seo_title_en";
  ALTER TABLE "posts" DROP COLUMN "seo_title_fr";
  ALTER TABLE "posts" DROP COLUMN "seo_title_de";
  ALTER TABLE "posts" DROP COLUMN "seo_title_ru";
  ALTER TABLE "posts" DROP COLUMN "seo_description_ro";
  ALTER TABLE "posts" DROP COLUMN "seo_description_en";
  ALTER TABLE "posts" DROP COLUMN "seo_description_fr";
  ALTER TABLE "posts" DROP COLUMN "seo_description_de";
  ALTER TABLE "posts" DROP COLUMN "seo_description_ru";
  ALTER TABLE "posts" DROP COLUMN "share_image_id";`)
}
