import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,ro}', to_jsonb('Date juridice ale Cramei OFRANDA: denumirea companiei, IDNO, adresa și datele de contact ale vinăriei din Moldova.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'ro' IN ('Datele companiei Crama OFRANDA.', 'Datele companiei Crama Ofranda.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,en}', to_jsonb('Legal information about OFRANDA Winery: company name, IDNO, registered address and contact details of the winery in Moldova.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'en' IN ('Company details for OFRANDA Winery.', 'Company details for Ofranda Winery.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,fr}', to_jsonb('Informations légales sur le Domaine OFRANDA : raison sociale, IDNO, adresse et coordonnées du domaine viticole en Moldavie.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'fr' IN ('Informations sur la société du Domaine OFRANDA.', 'Informations sur la société du Domaine Ofranda.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,de}', to_jsonb('Rechtliche Angaben zum Weingut OFRANDA: Firmenname, IDNO, Anschrift und Kontaktdaten des Weinguts in der Republik Moldau.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'de' IN ('Angaben zum Unternehmen Weingut OFRANDA.', 'Angaben zum Unternehmen Weingut Ofranda.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,ru}', to_jsonb('Юридическая информация о винодельне OFRANDA: название компании, IDNO, адрес и контактные данные винодельни в Молдове.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'ru' IN ('Сведения о компании винной усадьбы OFRANDA.', 'Сведения о компании винной усадьбы Ofranda.');`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,ro}', to_jsonb('Datele companiei Crama OFRANDA.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'ro' IN ('Date juridice ale Cramei OFRANDA: denumirea companiei, IDNO, adresa și datele de contact ale vinăriei din Moldova.', 'Date juridice ale Cramei Ofranda: denumirea companiei, IDNO, adresa și datele de contact ale vinăriei din Moldova.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,en}', to_jsonb('Company details for OFRANDA Winery.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'en' IN ('Legal information about OFRANDA Winery: company name, IDNO, registered address and contact details of the winery in Moldova.', 'Legal information about Ofranda Winery: company name, IDNO, registered address and contact details of the winery in Moldova.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,fr}', to_jsonb('Informations sur la société du Domaine OFRANDA.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'fr' IN ('Informations légales sur le Domaine OFRANDA : raison sociale, IDNO, adresse et coordonnées du domaine viticole en Moldavie.', 'Informations légales sur le Domaine Ofranda : raison sociale, IDNO, adresse et coordonnées du domaine viticole en Moldavie.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,de}', to_jsonb('Angaben zum Unternehmen Weingut OFRANDA.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'de' IN ('Rechtliche Angaben zum Weingut OFRANDA: Firmenname, IDNO, Anschrift und Kontaktdaten des Weinguts in der Republik Moldau.', 'Rechtliche Angaben zum Weingut Ofranda: Firmenname, IDNO, Anschrift und Kontaktdaten des Weinguts in der Republik Moldau.');
  UPDATE site_texts SET content = jsonb_set(content::jsonb, '{legal.docs.legal-information.description,ru}', to_jsonb('Сведения о компании винной усадьбы OFRANDA.'::text))
    WHERE content::jsonb -> 'legal.docs.legal-information.description' ->> 'ru' IN ('Юридическая информация о винодельне OFRANDA: название компании, IDNO, адрес и контактные данные винодельни в Молдове.', 'Юридическая информация о винодельне Ofranda: название компании, IDNO, адрес и контактные данные винодельни в Молдове.');`)
}
