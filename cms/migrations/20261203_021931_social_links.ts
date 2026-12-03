import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" ADD COLUMN "instagram_url" varchar;
  ALTER TABLE "site_texts" ADD COLUMN "facebook_url" varchar;
  ALTER TABLE "site_texts" ADD COLUMN "youtube_url" varchar;
  ALTER TABLE "site_texts" ADD COLUMN "tiktok_url" varchar;`)
  await db.execute(sql`UPDATE "site_texts" SET "facebook_url" = 'https://www.facebook.com/profile.php?id=61596181416108', "youtube_url" = 'https://www.youtube.com/@Crama_Ofranda', "tiktok_url" = 'https://www.tiktok.com/@crama_ofranda' WHERE "section" = 'footer'`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" DROP COLUMN "instagram_url";
  ALTER TABLE "site_texts" DROP COLUMN "facebook_url";
  ALTER TABLE "site_texts" DROP COLUMN "youtube_url";
  ALTER TABLE "site_texts" DROP COLUMN "tiktok_url";`)
}
