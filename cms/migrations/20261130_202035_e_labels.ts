import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "wines_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"lot" varchar NOT NULL,
  	"ean" varchar,
  	"live" boolean
  );
  
  ALTER TABLE "site_texts" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "wines_labels" ADD CONSTRAINT "wines_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "wines_labels_order_idx" ON "wines_labels" USING btree ("_order");
  CREATE INDEX "wines_labels_parent_id_idx" ON "wines_labels" USING btree ("_parent_id");`)
  await db.execute(sql`
   INSERT INTO "wines_labels" ("_order", "_parent_id", "id", "lot", "ean", "live")
   SELECT x.rn, x.wine_id, substr(md5(random()::text || x.format_id::text), 1, 24), x.lot,
     CASE WHEN x.rn = 1 THEN x.ean END,
     CASE WHEN x.rn = 1 THEN coalesce(x.label_live, false) ELSE false END
   FROM (
     SELECT w.id AS wine_id, w.ean, w.label_live, f.id AS format_id, f.lot,
       row_number() OVER (PARTITION BY w.id ORDER BY f._order) AS rn
     FROM "wines" w JOIN "wines_formats" f ON f._parent_id = w.id
   ) x;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "wines_labels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "wines_labels" CASCADE;
  ALTER TABLE "site_texts" ALTER COLUMN "name" SET NOT NULL;`)
}
