import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_terms_group" AS ENUM('label', 'unit', 'value');
  CREATE TABLE "site_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"section" varchar NOT NULL,
  	"order" numeric,
  	"missing" numeric DEFAULT 0,
  	"content" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "wines_vinification_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"attribute_id" integer NOT NULL,
  	"value" varchar,
  	"unit_id" integer,
  	"word_id" integer
  );
  
  CREATE TABLE "wines_terroir_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"attribute_id" integer NOT NULL,
  	"value" varchar,
  	"unit_id" integer,
  	"word_id" integer
  );
  
  CREATE TABLE "wines_serving_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"attribute_id" integer NOT NULL,
  	"value" varchar,
  	"unit_id" integer,
  	"word_id" integer
  );
  
  CREATE TABLE "wines_so2_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"parameter_id" integer NOT NULL,
  	"value" varchar,
  	"uncertainty" varchar,
  	"unit_id" integer
  );
  
  CREATE TABLE "wines_nutrition_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"parameter_id" integer NOT NULL,
  	"value" varchar,
  	"uncertainty" varchar,
  	"unit_id" integer,
  	"value2" varchar,
  	"unit2_id" integer
  );
  
  CREATE TABLE "wines_lab_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"parameter_id" integer NOT NULL,
  	"value" varchar,
  	"uncertainty" varchar,
  	"unit_id" integer
  );
  
  CREATE TABLE "wines_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"terms_id" integer
  );
  
  CREATE TABLE "terms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" "enum_terms_group" DEFAULT 'label' NOT NULL,
  	"ro" varchar,
  	"en" varchar NOT NULL,
  	"fr" varchar,
  	"de" varchar,
  	"ru" varchar,
  	"title" varchar,
  	"missing" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "posts_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "posts_locales" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "wines" ADD COLUMN "banner_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "banner_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "banner_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "banner_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "banner_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "intro_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "intro_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "intro_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "intro_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "intro_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "vintage_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "vintage_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "vintage_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "vintage_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "vintage_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "segment_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "segment_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "segment_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "segment_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "segment_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "body_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "body_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "body_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "body_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "body_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "ingredients_text_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "ingredients_text_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "ingredients_text_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "ingredients_text_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "ingredients_text_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_ingredients_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_ingredients_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_ingredients_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_ingredients_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_ingredients_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_allergens_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_allergens_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_allergens_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_allergens_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_allergens_ru" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_extra_ro" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_extra_en" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_extra_fr" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_extra_de" varchar;
  ALTER TABLE "wines" ADD COLUMN "e_extra_ru" varchar;
  ALTER TABLE "posts" ADD COLUMN "title_text_ro" varchar;
  ALTER TABLE "posts" ADD COLUMN "title_text_en" varchar;
  ALTER TABLE "posts" ADD COLUMN "title_text_fr" varchar;
  ALTER TABLE "posts" ADD COLUMN "title_text_de" varchar;
  ALTER TABLE "posts" ADD COLUMN "title_text_ru" varchar;
  ALTER TABLE "posts" ADD COLUMN "list_title" varchar;
  ALTER TABLE "posts" ADD COLUMN "intro_text_ro" varchar;
  ALTER TABLE "posts" ADD COLUMN "intro_text_en" varchar;
  ALTER TABLE "posts" ADD COLUMN "intro_text_fr" varchar;
  ALTER TABLE "posts" ADD COLUMN "intro_text_de" varchar;
  ALTER TABLE "posts" ADD COLUMN "intro_text_ru" varchar;
  ALTER TABLE "posts" ADD COLUMN "body_text_ro" varchar;
  ALTER TABLE "posts" ADD COLUMN "body_text_en" varchar;
  ALTER TABLE "posts" ADD COLUMN "body_text_fr" varchar;
  ALTER TABLE "posts" ADD COLUMN "body_text_de" varchar;
  ALTER TABLE "posts" ADD COLUMN "body_text_ru" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "site_texts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "terms_id" integer;
  ALTER TABLE "wines_vinification_rows" ADD CONSTRAINT "wines_vinification_rows_attribute_id_terms_id_fk" FOREIGN KEY ("attribute_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_vinification_rows" ADD CONSTRAINT "wines_vinification_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_vinification_rows" ADD CONSTRAINT "wines_vinification_rows_word_id_terms_id_fk" FOREIGN KEY ("word_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_vinification_rows" ADD CONSTRAINT "wines_vinification_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_terroir_rows" ADD CONSTRAINT "wines_terroir_rows_attribute_id_terms_id_fk" FOREIGN KEY ("attribute_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_terroir_rows" ADD CONSTRAINT "wines_terroir_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_terroir_rows" ADD CONSTRAINT "wines_terroir_rows_word_id_terms_id_fk" FOREIGN KEY ("word_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_terroir_rows" ADD CONSTRAINT "wines_terroir_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_serving_rows" ADD CONSTRAINT "wines_serving_rows_attribute_id_terms_id_fk" FOREIGN KEY ("attribute_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_serving_rows" ADD CONSTRAINT "wines_serving_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_serving_rows" ADD CONSTRAINT "wines_serving_rows_word_id_terms_id_fk" FOREIGN KEY ("word_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_serving_rows" ADD CONSTRAINT "wines_serving_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_so2_rows" ADD CONSTRAINT "wines_so2_rows_parameter_id_terms_id_fk" FOREIGN KEY ("parameter_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_so2_rows" ADD CONSTRAINT "wines_so2_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_so2_rows" ADD CONSTRAINT "wines_so2_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_nutrition_rows" ADD CONSTRAINT "wines_nutrition_rows_parameter_id_terms_id_fk" FOREIGN KEY ("parameter_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_nutrition_rows" ADD CONSTRAINT "wines_nutrition_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_nutrition_rows" ADD CONSTRAINT "wines_nutrition_rows_unit2_id_terms_id_fk" FOREIGN KEY ("unit2_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_nutrition_rows" ADD CONSTRAINT "wines_nutrition_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_lab_rows" ADD CONSTRAINT "wines_lab_rows_parameter_id_terms_id_fk" FOREIGN KEY ("parameter_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_lab_rows" ADD CONSTRAINT "wines_lab_rows_unit_id_terms_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."terms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wines_lab_rows" ADD CONSTRAINT "wines_lab_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_rels" ADD CONSTRAINT "wines_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."wines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wines_rels" ADD CONSTRAINT "wines_rels_terms_fk" FOREIGN KEY ("terms_id") REFERENCES "public"."terms"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "site_texts_section_idx" ON "site_texts" USING btree ("section");
  CREATE INDEX "site_texts_updated_at_idx" ON "site_texts" USING btree ("updated_at");
  CREATE INDEX "site_texts_created_at_idx" ON "site_texts" USING btree ("created_at");
  CREATE INDEX "wines_vinification_rows_order_idx" ON "wines_vinification_rows" USING btree ("_order");
  CREATE INDEX "wines_vinification_rows_parent_id_idx" ON "wines_vinification_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_vinification_rows_attribute_idx" ON "wines_vinification_rows" USING btree ("attribute_id");
  CREATE INDEX "wines_vinification_rows_unit_idx" ON "wines_vinification_rows" USING btree ("unit_id");
  CREATE INDEX "wines_vinification_rows_word_idx" ON "wines_vinification_rows" USING btree ("word_id");
  CREATE INDEX "wines_terroir_rows_order_idx" ON "wines_terroir_rows" USING btree ("_order");
  CREATE INDEX "wines_terroir_rows_parent_id_idx" ON "wines_terroir_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_terroir_rows_attribute_idx" ON "wines_terroir_rows" USING btree ("attribute_id");
  CREATE INDEX "wines_terroir_rows_unit_idx" ON "wines_terroir_rows" USING btree ("unit_id");
  CREATE INDEX "wines_terroir_rows_word_idx" ON "wines_terroir_rows" USING btree ("word_id");
  CREATE INDEX "wines_serving_rows_order_idx" ON "wines_serving_rows" USING btree ("_order");
  CREATE INDEX "wines_serving_rows_parent_id_idx" ON "wines_serving_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_serving_rows_attribute_idx" ON "wines_serving_rows" USING btree ("attribute_id");
  CREATE INDEX "wines_serving_rows_unit_idx" ON "wines_serving_rows" USING btree ("unit_id");
  CREATE INDEX "wines_serving_rows_word_idx" ON "wines_serving_rows" USING btree ("word_id");
  CREATE INDEX "wines_so2_rows_order_idx" ON "wines_so2_rows" USING btree ("_order");
  CREATE INDEX "wines_so2_rows_parent_id_idx" ON "wines_so2_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_so2_rows_parameter_idx" ON "wines_so2_rows" USING btree ("parameter_id");
  CREATE INDEX "wines_so2_rows_unit_idx" ON "wines_so2_rows" USING btree ("unit_id");
  CREATE INDEX "wines_nutrition_rows_order_idx" ON "wines_nutrition_rows" USING btree ("_order");
  CREATE INDEX "wines_nutrition_rows_parent_id_idx" ON "wines_nutrition_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_nutrition_rows_parameter_idx" ON "wines_nutrition_rows" USING btree ("parameter_id");
  CREATE INDEX "wines_nutrition_rows_unit_idx" ON "wines_nutrition_rows" USING btree ("unit_id");
  CREATE INDEX "wines_nutrition_rows_unit2_idx" ON "wines_nutrition_rows" USING btree ("unit2_id");
  CREATE INDEX "wines_lab_rows_order_idx" ON "wines_lab_rows" USING btree ("_order");
  CREATE INDEX "wines_lab_rows_parent_id_idx" ON "wines_lab_rows" USING btree ("_parent_id");
  CREATE INDEX "wines_lab_rows_parameter_idx" ON "wines_lab_rows" USING btree ("parameter_id");
  CREATE INDEX "wines_lab_rows_unit_idx" ON "wines_lab_rows" USING btree ("unit_id");
  CREATE INDEX "wines_rels_order_idx" ON "wines_rels" USING btree ("order");
  CREATE INDEX "wines_rels_parent_idx" ON "wines_rels" USING btree ("parent_id");
  CREATE INDEX "wines_rels_path_idx" ON "wines_rels" USING btree ("path");
  CREATE INDEX "wines_rels_terms_id_idx" ON "wines_rels" USING btree ("terms_id");
  CREATE INDEX "terms_updated_at_idx" ON "terms" USING btree ("updated_at");
  CREATE INDEX "terms_created_at_idx" ON "terms" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_site_texts_fk" FOREIGN KEY ("site_texts_id") REFERENCES "public"."site_texts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_terms_fk" FOREIGN KEY ("terms_id") REFERENCES "public"."terms"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_site_texts_id_idx" ON "payload_locked_documents_rels" USING btree ("site_texts_id");
  CREATE INDEX "payload_locked_documents_rels_terms_id_idx" ON "payload_locked_documents_rels" USING btree ("terms_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_texts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_vinification_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_terroir_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_serving_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_so2_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_nutrition_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_lab_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "wines_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "terms" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_texts" CASCADE;
  DROP TABLE "wines_vinification_rows" CASCADE;
  DROP TABLE "wines_terroir_rows" CASCADE;
  DROP TABLE "wines_serving_rows" CASCADE;
  DROP TABLE "wines_so2_rows" CASCADE;
  DROP TABLE "wines_nutrition_rows" CASCADE;
  DROP TABLE "wines_lab_rows" CASCADE;
  DROP TABLE "wines_rels" CASCADE;
  DROP TABLE "terms" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_site_texts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_terms_fk";
  
  DROP INDEX "payload_locked_documents_rels_site_texts_id_idx";
  DROP INDEX "payload_locked_documents_rels_terms_id_idx";
  ALTER TABLE "posts_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "posts_locales" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "wines" DROP COLUMN "banner_text_ro";
  ALTER TABLE "wines" DROP COLUMN "banner_text_en";
  ALTER TABLE "wines" DROP COLUMN "banner_text_fr";
  ALTER TABLE "wines" DROP COLUMN "banner_text_de";
  ALTER TABLE "wines" DROP COLUMN "banner_text_ru";
  ALTER TABLE "wines" DROP COLUMN "intro_text_ro";
  ALTER TABLE "wines" DROP COLUMN "intro_text_en";
  ALTER TABLE "wines" DROP COLUMN "intro_text_fr";
  ALTER TABLE "wines" DROP COLUMN "intro_text_de";
  ALTER TABLE "wines" DROP COLUMN "intro_text_ru";
  ALTER TABLE "wines" DROP COLUMN "vintage_text_ro";
  ALTER TABLE "wines" DROP COLUMN "vintage_text_en";
  ALTER TABLE "wines" DROP COLUMN "vintage_text_fr";
  ALTER TABLE "wines" DROP COLUMN "vintage_text_de";
  ALTER TABLE "wines" DROP COLUMN "vintage_text_ru";
  ALTER TABLE "wines" DROP COLUMN "segment_text_ro";
  ALTER TABLE "wines" DROP COLUMN "segment_text_en";
  ALTER TABLE "wines" DROP COLUMN "segment_text_fr";
  ALTER TABLE "wines" DROP COLUMN "segment_text_de";
  ALTER TABLE "wines" DROP COLUMN "segment_text_ru";
  ALTER TABLE "wines" DROP COLUMN "body_text_ro";
  ALTER TABLE "wines" DROP COLUMN "body_text_en";
  ALTER TABLE "wines" DROP COLUMN "body_text_fr";
  ALTER TABLE "wines" DROP COLUMN "body_text_de";
  ALTER TABLE "wines" DROP COLUMN "body_text_ru";
  ALTER TABLE "wines" DROP COLUMN "ingredients_text_ro";
  ALTER TABLE "wines" DROP COLUMN "ingredients_text_en";
  ALTER TABLE "wines" DROP COLUMN "ingredients_text_fr";
  ALTER TABLE "wines" DROP COLUMN "ingredients_text_de";
  ALTER TABLE "wines" DROP COLUMN "ingredients_text_ru";
  ALTER TABLE "wines" DROP COLUMN "e_ingredients_ro";
  ALTER TABLE "wines" DROP COLUMN "e_ingredients_en";
  ALTER TABLE "wines" DROP COLUMN "e_ingredients_fr";
  ALTER TABLE "wines" DROP COLUMN "e_ingredients_de";
  ALTER TABLE "wines" DROP COLUMN "e_ingredients_ru";
  ALTER TABLE "wines" DROP COLUMN "e_allergens_ro";
  ALTER TABLE "wines" DROP COLUMN "e_allergens_en";
  ALTER TABLE "wines" DROP COLUMN "e_allergens_fr";
  ALTER TABLE "wines" DROP COLUMN "e_allergens_de";
  ALTER TABLE "wines" DROP COLUMN "e_allergens_ru";
  ALTER TABLE "wines" DROP COLUMN "e_extra_ro";
  ALTER TABLE "wines" DROP COLUMN "e_extra_en";
  ALTER TABLE "wines" DROP COLUMN "e_extra_fr";
  ALTER TABLE "wines" DROP COLUMN "e_extra_de";
  ALTER TABLE "wines" DROP COLUMN "e_extra_ru";
  ALTER TABLE "posts" DROP COLUMN "title_text_ro";
  ALTER TABLE "posts" DROP COLUMN "title_text_en";
  ALTER TABLE "posts" DROP COLUMN "title_text_fr";
  ALTER TABLE "posts" DROP COLUMN "title_text_de";
  ALTER TABLE "posts" DROP COLUMN "title_text_ru";
  ALTER TABLE "posts" DROP COLUMN "list_title";
  ALTER TABLE "posts" DROP COLUMN "intro_text_ro";
  ALTER TABLE "posts" DROP COLUMN "intro_text_en";
  ALTER TABLE "posts" DROP COLUMN "intro_text_fr";
  ALTER TABLE "posts" DROP COLUMN "intro_text_de";
  ALTER TABLE "posts" DROP COLUMN "intro_text_ru";
  ALTER TABLE "posts" DROP COLUMN "body_text_ro";
  ALTER TABLE "posts" DROP COLUMN "body_text_en";
  ALTER TABLE "posts" DROP COLUMN "body_text_fr";
  ALTER TABLE "posts" DROP COLUMN "body_text_de";
  ALTER TABLE "posts" DROP COLUMN "body_text_ru";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "site_texts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "terms_id";
  DROP TYPE "public"."enum_terms_group";`)
}
