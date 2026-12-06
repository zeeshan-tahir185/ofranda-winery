import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$
  DECLARE
    p record;
    t record;
    nid integer;
  BEGIN
    FOR p IN SELECT * FROM (VALUES ('noteTerms', 'vinification'), ('profileTerms', 'profile'), ('pairingTerms', 'pairing')) AS v(path, grp) LOOP
      FOR t IN SELECT DISTINCT r.terms_id AS id FROM wines_rels r WHERE r.path = p.path AND r.terms_id IS NOT NULL ORDER BY 1 LOOP
        IF EXISTS (SELECT 1 FROM terms x WHERE x.id = t.id AND x."group" IN ('label', 'unit', 'value'))
          AND NOT EXISTS (SELECT 1 FROM wines_lab_rows WHERE t.id IN (parameter_id, unit_id))
          AND NOT EXISTS (SELECT 1 FROM wines_so2_rows WHERE t.id IN (parameter_id, unit_id))
          AND NOT EXISTS (SELECT 1 FROM wines_nutrition_rows WHERE t.id IN (parameter_id, unit_id, unit2_id))
          AND NOT EXISTS (SELECT 1 FROM wines_serving_rows WHERE t.id IN (attribute_id, unit_id, word_id))
          AND NOT EXISTS (SELECT 1 FROM wines_terroir_rows WHERE t.id IN (attribute_id, unit_id, word_id))
          AND NOT EXISTS (SELECT 1 FROM wines_vinification_rows WHERE t.id IN (attribute_id, unit_id, word_id))
        THEN
          UPDATE terms SET "group" = p.grp::enum_terms_group WHERE id = t.id;
        ELSIF NOT EXISTS (SELECT 1 FROM terms x WHERE x.id = t.id AND x."group" = p.grp::enum_terms_group) THEN
          INSERT INTO terms ("group", ro, en, fr, de, ru, title)
            SELECT p.grp::enum_terms_group, ro, en, fr, de, ru, title FROM terms WHERE id = t.id
            RETURNING id INTO nid;
          UPDATE wines_rels SET terms_id = nid WHERE path = p.path AND terms_id = t.id;
        END IF;
      END LOOP;
    END LOOP;

    FOR t IN
      SELECT x.id AS dup, k.id AS keep FROM terms x
      JOIN LATERAL (
        SELECT min(y.id) AS id FROM terms y
        WHERE y."group" = x."group" AND lower(trim(y.en)) = lower(trim(x.en)) AND lower(trim(coalesce(y.ro, ''))) = lower(trim(coalesce(x.ro, '')))
      ) k ON k.id < x.id
    LOOP
      UPDATE wines_rels SET terms_id = t.keep WHERE terms_id = t.dup;
      UPDATE wines_lab_rows SET parameter_id = t.keep WHERE parameter_id = t.dup;
      UPDATE wines_lab_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_so2_rows SET parameter_id = t.keep WHERE parameter_id = t.dup;
      UPDATE wines_so2_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_nutrition_rows SET parameter_id = t.keep WHERE parameter_id = t.dup;
      UPDATE wines_nutrition_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_nutrition_rows SET unit2_id = t.keep WHERE unit2_id = t.dup;
      UPDATE wines_serving_rows SET attribute_id = t.keep WHERE attribute_id = t.dup;
      UPDATE wines_serving_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_serving_rows SET word_id = t.keep WHERE word_id = t.dup;
      UPDATE wines_terroir_rows SET attribute_id = t.keep WHERE attribute_id = t.dup;
      UPDATE wines_terroir_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_terroir_rows SET word_id = t.keep WHERE word_id = t.dup;
      UPDATE wines_vinification_rows SET attribute_id = t.keep WHERE attribute_id = t.dup;
      UPDATE wines_vinification_rows SET unit_id = t.keep WHERE unit_id = t.dup;
      UPDATE wines_vinification_rows SET word_id = t.keep WHERE word_id = t.dup;
      DELETE FROM terms WHERE id = t.dup;
    END LOOP;

    DELETE FROM wines_rels r USING wines_rels o
      WHERE r.parent_id = o.parent_id AND r.path = o.path AND r.terms_id = o.terms_id AND r.id > o.id;

    IF NOT EXISTS (SELECT 1 FROM terms WHERE "group" = 'type') THEN
      INSERT INTO terms ("group", ro, en, fr, de, ru, title)
        VALUES ('type', 'Vin roșu sec', 'Dry red wine', 'Vin rouge sec', 'Trockener Rotwein', 'Красное сухое вино', 'Dry red wine · Vin roșu sec')
        RETURNING id INTO nid;
      UPDATE wines SET type_term_id = nid WHERE type_term_id IS NULL;
    END IF;
  END $$;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`UPDATE wines SET type_term_id = NULL;`)
}
