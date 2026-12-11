import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "@payloadcms/translations/languages/en";
import { ro } from "@payloadcms/translations/languages/ro";
import { fr } from "@payloadcms/translations/languages/fr";
import { de } from "@payloadcms/translations/languages/de";
import { ru } from "@payloadcms/translations/languages/ru";
import sharp from "sharp";
import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Wines } from "./cms/collections/Wines";
import { Posts } from "./cms/collections/Posts";
import { Terms } from "./cms/collections/Terms";
import { People } from "./cms/collections/People";
import { Certificates } from "./cms/collections/Certificates";
import { NewsCategories } from "./cms/collections/NewsCategories";
import { ConsentRecords } from "./cms/collections/ConsentRecords";
import { SiteTexts, ensureTextSections } from "./cms/collections/SiteTexts";
import { migrations } from "./cms/migrations";
import { refreshMediaUsage } from "./cms/media-usage";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "",
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — Crama Ofranda" },
    importMap: { baseDir: dirname },
    components: { beforeDashboard: ["/cms/admin/Guide#Guide"] },
  },
  ...(process.env.SMTP_USER && process.env.SMTP_PASS
    ? {
        email: nodemailerAdapter({
          defaultFromAddress: process.env.SMTP_USER,
          defaultFromName: "Crama Ofranda",
          skipVerify: true,
          transportOptions: {
            host: process.env.SMTP_HOST || "smtp.gmail.com",
            port: Number(process.env.SMTP_PORT || 465),
            secure: Number(process.env.SMTP_PORT || 465) === 465,
            auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
          },
        }),
      }
    : {}),
  i18n: {
    fallbackLanguage: "en",
    supportedLanguages: { en, ro, fr, de, ru },
  },
  localization: {
    locales: [
      { code: "ro", label: "Română" },
      { code: "en", label: "English" },
      { code: "fr", label: "Français" },
      { code: "de", label: "Deutsch" },
      { code: "ru", label: "Русский" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  collections: [SiteTexts, People, Certificates, Media, Wines, Terms, Posts, NewsCategories, ConsentRecords, Users],
  onInit: async (payload) => {
    await ensureTextSections(payload);
    refreshMediaUsage(payload).catch(() => {});
  },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || "" },
    migrationDir: path.resolve(dirname, "cms/migrations"),
    prodMigrations: migrations,
  }),
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  sharp,
  upload: { responseOnLimit: "Fișierul este prea mare (prea greu). Maximum 20 MB per fișier. / The file is too heavy. Maximum 20 MB per file." },
  typescript: { autoGenerate: false },
});
