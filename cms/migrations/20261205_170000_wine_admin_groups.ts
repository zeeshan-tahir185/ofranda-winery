import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_terms_group" ADD VALUE 'type' BEFORE 'label';
  ALTER TYPE "public"."enum_terms_group" ADD VALUE 'vinification' BEFORE 'label';
  ALTER TYPE "public"."enum_terms_group" ADD VALUE 'profile' BEFORE 'label';
  ALTER TYPE "public"."enum_terms_group" ADD VALUE 'pairing' BEFORE 'label';
  ALTER TABLE "terms" ALTER COLUMN "group" DROP DEFAULT;
  ALTER TABLE "wines" ADD COLUMN "type_term_id" integer;
  ALTER TABLE "wines" ADD COLUMN "hidden" boolean;
  ALTER TABLE "wines" ADD CONSTRAINT "wines_type_term_id_terms_id_fk" FOREIGN KEY ("type_term_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "wines_type_term_idx" ON "wines" USING btree ("type_term_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" DROP CONSTRAINT "wines_type_term_id_terms_id_fk";
  
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE text;
  ALTER TABLE "terms" ALTER COLUMN "group" SET DEFAULT 'label'::text;
  DROP TYPE "public"."enum_terms_group";
  CREATE TYPE "public"."enum_terms_group" AS ENUM('label', 'unit', 'value');
  ALTER TABLE "terms" ALTER COLUMN "group" SET DEFAULT 'label'::"public"."enum_terms_group";
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE "public"."enum_terms_group" USING "group"::"public"."enum_terms_group";
  DROP INDEX "wines_type_term_idx";
  ALTER TABLE "wines" DROP COLUMN "type_term_id";
  ALTER TABLE "wines" DROP COLUMN "hidden";`)
}
