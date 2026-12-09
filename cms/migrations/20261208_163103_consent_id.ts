import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "consent_records" ADD COLUMN "consent_id" varchar;
  CREATE INDEX "consent_records_consent_id_idx" ON "consent_records" USING btree ("consent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "consent_records_consent_id_idx";
  ALTER TABLE "consent_records" DROP COLUMN "consent_id";`)
}
