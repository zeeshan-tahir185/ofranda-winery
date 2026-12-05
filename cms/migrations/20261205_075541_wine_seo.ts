import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" ADD COLUMN "seo_title_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_title_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_title_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_title_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_title_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_description_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_description_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_description_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_description_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "seo_description_ru" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" DROP COLUMN "seo_title_ro";
  ALTER TABLE "wines" DROP COLUMN "seo_title_en";
  ALTER TABLE "wines" DROP COLUMN "seo_title_fr";
  ALTER TABLE "wines" DROP COLUMN "seo_title_de";
  ALTER TABLE "wines" DROP COLUMN "seo_title_ru";
  ALTER TABLE "wines" DROP COLUMN "seo_description_ro";
  ALTER TABLE "wines" DROP COLUMN "seo_description_en";
  ALTER TABLE "wines" DROP COLUMN "seo_description_fr";
  ALTER TABLE "wines" DROP COLUMN "seo_description_de";
  ALTER TABLE "wines" DROP COLUMN "seo_description_ru";`)
}
