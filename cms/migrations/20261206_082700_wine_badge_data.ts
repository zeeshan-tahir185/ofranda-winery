import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$
  DECLARE
    nid integer;
  BEGIN
    INSERT INTO terms ("group", ro, en, fr, de, ru, title, missing)
      VALUES ('badge', 'Prima îmbuteliere · Colecție limitată', 'First bottling · Limited edition', 'Première mise en bouteille · Édition limitée', 'Erste Abfüllung · Limitierte Edition', 'Первый розлив · Лимитированная серия', 'First bottling · Limited edition · Prima îmbuteliere · Colecție limitată', 0)
      RETURNING id INTO nid;
    UPDATE wines SET badge_term_id = nid WHERE limited IS TRUE AND badge_term_id IS NULL;
  END $$;
  ALTER TABLE "wines" DROP COLUMN "limited";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "wines" ADD COLUMN "limited" boolean;
  UPDATE wines SET limited = TRUE WHERE badge_term_id IS NOT NULL;`)
}
