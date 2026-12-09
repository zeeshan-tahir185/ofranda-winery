import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" ADD COLUMN "home_share_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "story_share_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "cert_share_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "news_share_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "privacy_share_id" integer;
  ALTER TABLE "site_texts" ADD COLUMN "cookie_share_id" integer;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_home_share_id_media_id_fk" FOREIGN KEY ("home_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_story_share_id_media_id_fk" FOREIGN KEY ("story_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_cert_share_id_media_id_fk" FOREIGN KEY ("cert_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_news_share_id_media_id_fk" FOREIGN KEY ("news_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_privacy_share_id_media_id_fk" FOREIGN KEY ("privacy_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_cookie_share_id_media_id_fk" FOREIGN KEY ("cookie_share_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_texts_home_share_idx" ON "site_texts" USING btree ("home_share_id");
  CREATE INDEX "site_texts_story_share_idx" ON "site_texts" USING btree ("story_share_id");
  CREATE INDEX "site_texts_cert_share_idx" ON "site_texts" USING btree ("cert_share_id");
  CREATE INDEX "site_texts_news_share_idx" ON "site_texts" USING btree ("news_share_id");
  CREATE INDEX "site_texts_privacy_share_idx" ON "site_texts" USING btree ("privacy_share_id");
  CREATE INDEX "site_texts_cookie_share_idx" ON "site_texts" USING btree ("cookie_share_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_home_share_id_media_id_fk";
  
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_story_share_id_media_id_fk";
  
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_cert_share_id_media_id_fk";
  
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_news_share_id_media_id_fk";
  
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_privacy_share_id_media_id_fk";
  
  ALTER TABLE "site_texts" DROP CONSTRAINT "site_texts_cookie_share_id_media_id_fk";
  
  DROP INDEX "site_texts_home_share_idx";
  DROP INDEX "site_texts_story_share_idx";
  DROP INDEX "site_texts_cert_share_idx";
  DROP INDEX "site_texts_news_share_idx";
  DROP INDEX "site_texts_privacy_share_idx";
  DROP INDEX "site_texts_cookie_share_idx";
  ALTER TABLE "site_texts" DROP COLUMN "home_share_id";
  ALTER TABLE "site_texts" DROP COLUMN "story_share_id";
  ALTER TABLE "site_texts" DROP COLUMN "cert_share_id";
  ALTER TABLE "site_texts" DROP COLUMN "news_share_id";
  ALTER TABLE "site_texts" DROP COLUMN "privacy_share_id";
  ALTER TABLE "site_texts" DROP COLUMN "cookie_share_id";`)
}
