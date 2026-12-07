import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_terms_group" ADD VALUE 'badge' BEFORE 'vinification';
  ALTER TABLE "wines" ADD COLUMN "badge_term_id" integer;
  ALTER TABLE "wines" ADD CONSTRAINT "wines_badge_term_id_terms_id_fk" FOREIGN KEY ("badge_term_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "wines_badge_term_idx" ON "wines" USING btree ("badge_term_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" DROP CONSTRAINT "wines_badge_term_id_terms_id_fk";
  
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_terms_group";
  CREATE TYPE "public"."enum_terms_group" AS ENUM('type', 'vinification', 'profile', 'pairing', 'label', 'unit', 'value');
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE "public"."enum_terms_group" USING "group"::"public"."enum_terms_group";
  DROP INDEX "wines_badge_term_idx";
  ALTER TABLE "wines" DROP COLUMN "badge_term_id";`)
}
