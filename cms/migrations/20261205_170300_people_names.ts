import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "people" ADD COLUMN "name_text_ro" varchar;
  ALTER TABLE "people" ADD COLUMN "name_text_en" varchar;
  ALTER TABLE "people" ADD COLUMN "name_text_fr" varchar;
  ALTER TABLE "people" ADD COLUMN "name_text_de" varchar;
  ALTER TABLE "people" ADD COLUMN "name_text_ru" varchar;
  UPDATE "people" SET "name_text_ro" = "name";
  UPDATE "people" SET "name_text_en" = 'The OFRANDA people', "name_text_fr" = 'Les gens d''OFRANDA', "name_text_de" = 'Die Menschen von OFRANDA', "name_text_ru" = 'Люди OFRANDA' WHERE lower("name") = 'oamenii ofranda';
  UPDATE "people" SET "name_text_en" = 'The hands behind the winery', "name_text_fr" = 'Les mains de la cave', "name_text_de" = 'Die Hände der Kellerei', "name_text_ru" = 'Руки винодельни' WHERE lower("name") = 'mâinile din vinărie';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "people" DROP COLUMN "name_text_ro";
  ALTER TABLE "people" DROP COLUMN "name_text_en";
  ALTER TABLE "people" DROP COLUMN "name_text_fr";
  ALTER TABLE "people" DROP COLUMN "name_text_de";
  ALTER TABLE "people" DROP COLUMN "name_text_ru";`)
}
