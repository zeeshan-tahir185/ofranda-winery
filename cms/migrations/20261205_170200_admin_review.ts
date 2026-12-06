import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "terms" ALTER COLUMN "group" DROP NOT NULL;
  ALTER TABLE "posts" ADD COLUMN "hidden" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "terms" ALTER COLUMN "group" SET NOT NULL;
  ALTER TABLE "posts" DROP COLUMN "hidden";`)
}
