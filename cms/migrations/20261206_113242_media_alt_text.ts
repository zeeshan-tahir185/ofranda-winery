import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN "alt_text_ro" varchar;
  ALTER TABLE "media" ADD COLUMN "alt_text_en" varchar;
  ALTER TABLE "media" ADD COLUMN "alt_text_fr" varchar;
  ALTER TABLE "media" ADD COLUMN "alt_text_de" varchar;
  ALTER TABLE "media" ADD COLUMN "alt_text_ru" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DROP COLUMN "alt_text_ro";
  ALTER TABLE "media" DROP COLUMN "alt_text_en";
  ALTER TABLE "media" DROP COLUMN "alt_text_fr";
  ALTER TABLE "media" DROP COLUMN "alt_text_de";
  ALTER TABLE "media" DROP COLUMN "alt_text_ru";`)
}
