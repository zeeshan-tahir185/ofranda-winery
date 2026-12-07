import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines_formats" ADD COLUMN "price" numeric;
  ALTER TABLE "wines" ADD COLUMN "show_price" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines_formats" DROP COLUMN "price";
  ALTER TABLE "wines" DROP COLUMN "show_price";`)
}
