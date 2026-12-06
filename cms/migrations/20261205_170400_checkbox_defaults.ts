import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" ALTER COLUMN "page_live" SET DEFAULT false;
  ALTER TABLE "wines" ALTER COLUMN "hidden" SET DEFAULT false;
  ALTER TABLE "posts" ALTER COLUMN "hidden" SET DEFAULT false;
  UPDATE "wines" SET "page_live" = false WHERE "page_live" IS NULL;
  UPDATE "wines" SET "hidden" = false WHERE "hidden" IS NULL;
  UPDATE "posts" SET "hidden" = false WHERE "hidden" IS NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines" ALTER COLUMN "page_live" DROP DEFAULT;
  ALTER TABLE "wines" ALTER COLUMN "hidden" DROP DEFAULT;
  ALTER TABLE "posts" ALTER COLUMN "hidden" DROP DEFAULT;`)
}
