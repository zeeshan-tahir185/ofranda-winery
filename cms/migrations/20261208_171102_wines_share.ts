import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" ADD COLUMN "wines_share_id" integer;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_wines_share_id_media_id_fk" FOREIGN KEY ("wines_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_texts_wines_share_idx" ON "site_texts" USING btree ("wines_share_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_wines_share_id_media_id_fk";
  
  DROP INDEX "site_texts_wines_share_idx";
  ALTER TABLE "site_texts" DROP COLUMN "wines_share_id";`)
}
