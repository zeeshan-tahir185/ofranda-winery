import path from 'path'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { certDocs, certificates } from '../../lib/content'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_certificates_type" AS ENUM('eco', 'bdv');
  CREATE TYPE "public"."enum_certificates_stage" AS ENUM('1', '2', '3');
  CREATE TABLE "certificates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"type" "enum_certificates_type" DEFAULT 'eco' NOT NULL,
  	"year" varchar NOT NULL,
  	"number" varchar NOT NULL,
  	"valid_from" timestamp(3) with time zone,
  	"valid_to" timestamp(3) with time zone,
  	"link" varchar,
  	"stage" "enum_certificates_stage",
  	"hectares" numeric,
  	"issued" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "certificates_id" integer;
  CREATE INDEX "certificates_updated_at_idx" ON "certificates" USING btree ("updated_at");
  CREATE INDEX "certificates_created_at_idx" ON "certificates" USING btree ("created_at");
  CREATE UNIQUE INDEX "certificates_filename_idx" ON "certificates" USING btree ("filename");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificates_fk" FOREIGN KEY ("certificates_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_certificates_id_idx" ON "payload_locked_documents_rels" USING btree ("certificates_id");`)

  const noon = (d: string) => `${d}T12:00:00.000Z`
  for (const d of certDocs) {
    await payload.create({
      collection: 'certificates',
      data:
        d.type === 'bdv'
          ? { type: 'bdv', year: d.year, number: d.number, stage: String(d.stage) as '1' | '2' | '3', hectares: d.hectares, issued: noon(d.issued) }
          : { type: 'eco', year: d.year, number: d.number, validFrom: noon(d.from), validTo: noon(d.to), link: d.year === '2027' ? certificates.ecocert.link : undefined },
      filePath: path.resolve(process.cwd(), 'public', d.file.replace(/^\//, '')),
      req,
    })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "certificates" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "certificates" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_certificates_fk";
  
  DROP INDEX "payload_locked_documents_rels_certificates_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "certificates_id";
  DROP TYPE "public"."enum_certificates_type";
  DROP TYPE "public"."enum_certificates_stage";`)
}
