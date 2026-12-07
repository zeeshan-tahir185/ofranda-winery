import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_terms_group";
  DO $$
  DECLARE
    m record;
    t record;
    nid integer;
  BEGIN
    CREATE TEMP TABLE term_copies (orig integer, grp text, nid integer) ON COMMIT DROP;
    FOR m IN SELECT * FROM (VALUES
      (1, 'wines_vinification_rows', 'attribute_id', 'vinAttr'),
      (2, 'wines_vinification_rows', 'unit_id', 'vinUnit'),
      (3, 'wines_vinification_rows', 'word_id', 'vinValue'),
      (4, 'wines_terroir_rows', 'attribute_id', 'terroirAttr'),
      (5, 'wines_terroir_rows', 'unit_id', 'terroirUnit'),
      (6, 'wines_terroir_rows', 'word_id', 'terroirValue'),
      (7, 'wines_serving_rows', 'attribute_id', 'servingAttr'),
      (8, 'wines_serving_rows', 'unit_id', 'servingUnit'),
      (9, 'wines_serving_rows', 'word_id', 'servingValue'),
      (10, 'wines_so2_rows', 'parameter_id', 'so2Param'),
      (11, 'wines_so2_rows', 'unit_id', 'so2Unit'),
      (12, 'wines_nutrition_rows', 'parameter_id', 'nutritionParam'),
      (13, 'wines_nutrition_rows', 'unit_id', 'nutritionUnit'),
      (14, 'wines_nutrition_rows', 'unit2_id', 'nutritionUnit'),
      (15, 'wines_lab_rows', 'parameter_id', 'labParam'),
      (16, 'wines_lab_rows', 'unit_id', 'labUnit')
    ) AS v(n, tbl, col, grp) ORDER BY n LOOP
      FOR t IN EXECUTE format('SELECT DISTINCT x.%I AS id, terms."group" AS g FROM %I x JOIN terms ON terms.id = x.%I ORDER BY 1', m.col, m.tbl, m.col) LOOP
        IF t.g = m.grp THEN
          CONTINUE;
        ELSIF t.g IS NULL OR t.g IN ('label', 'unit', 'value') THEN
          UPDATE terms SET "group" = m.grp WHERE id = t.id;
        ELSE
          SELECT c.nid INTO nid FROM term_copies c WHERE c.orig = t.id AND c.grp = m.grp;
          IF nid IS NULL THEN
            INSERT INTO terms ("group", ro, en, fr, de, ru, title, missing)
              SELECT m.grp, ro, en, fr, de, ru, title, missing FROM terms WHERE id = t.id
              RETURNING id INTO nid;
            INSERT INTO term_copies VALUES (t.id, m.grp, nid);
          END IF;
          EXECUTE format('UPDATE %I SET %I = $1 WHERE %I = $2', m.tbl, m.col, m.col) USING nid, t.id;
        END IF;
      END LOOP;
    END LOOP;
    UPDATE terms SET "group" = NULL WHERE "group" IN ('label', 'unit', 'value');
  END $$;
  CREATE TYPE "public"."enum_terms_group" AS ENUM('type', 'badge', 'vinification', 'profile', 'pairing', 'vinAttr', 'vinUnit', 'vinValue', 'terroirAttr', 'terroirUnit', 'terroirValue', 'servingAttr', 'servingUnit', 'servingValue', 'so2Param', 'so2Unit', 'nutritionParam', 'nutritionUnit', 'labParam', 'labUnit');
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE "public"."enum_terms_group" USING "group"::"public"."enum_terms_group";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_terms_group";
  UPDATE terms SET "group" = CASE
    WHEN "group" IN ('vinAttr', 'terroirAttr', 'servingAttr', 'so2Param', 'nutritionParam', 'labParam') THEN 'label'
    WHEN "group" IN ('vinUnit', 'terroirUnit', 'servingUnit', 'so2Unit', 'nutritionUnit', 'labUnit') THEN 'unit'
    WHEN "group" IN ('vinValue', 'terroirValue', 'servingValue') THEN 'value'
    ELSE "group" END;
  CREATE TYPE "public"."enum_terms_group" AS ENUM('type', 'badge', 'vinification', 'profile', 'pairing', 'label', 'unit', 'value');
  ALTER TABLE "terms" ALTER COLUMN "group" SET DATA TYPE "public"."enum_terms_group" USING "group"::"public"."enum_terms_group";`)
}
