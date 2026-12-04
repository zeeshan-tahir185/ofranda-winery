import path from 'path'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

const singles: [string, string][] = [
  ['hero_photo_id', 'hero-poster.jpg'],
  ['philosophy_photo_id', 'philo-reeds.jpg'],
  ['land_photo_id', 'land-rows.jpg'],
  ['story_hero_id', 'seed:IMG_4985.jpg'],
  ['founder_photo_id', 'story-cellar.jpg'],
  ['founder_photo_small_id', 'story-vineyard.jpg'],
  ['cert_page_hero_id', 'earth-poster.jpg'],
]

const mosaic = ['seed:IMG_5294.jpg', 'seed:IMG_5153.jpg', 'seed:IMG_5257.jpg', 'aerial.jpg', 'sunrise.jpg', 'seed:IMG_5134.jpg']

type Row = Record<string, number | string | null>

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const rows = (q: ReturnType<typeof sql>) => db.execute(q).then((r) => (r as unknown as { rows: Row[] }).rows)
  const upload = async (file: string) =>
    (await payload.create({
      collection: 'media',
      data: {},
      filePath: file.startsWith('seed:') ? path.resolve(process.cwd(), 'cms/seed-media', file.slice(5)) : path.resolve(process.cwd(), 'public/media', file),
      req,
    })).id as number

  const slides = new Set((await rows(sql`SELECT "media_id" FROM "site_texts_rels" WHERE "path" = 'slides'`)).map((r) => Number(r.media_id)))
  const uses = new Map<number, number>()
  const count = (id: unknown) => id && uses.set(Number(id), (uses.get(Number(id)) ?? 0) + 1)

  const texts = await rows(sql`SELECT * FROM "site_texts"`)
  for (const t of texts) for (const [column] of singles) count(t[column])
  const tiles = await rows(sql`SELECT "id", "order", "media_id" FROM "site_texts_rels" WHERE "path" = 'mosaic' ORDER BY "order"`)
  for (const tile of tiles) count(tile.media_id)

  const shared = (id: unknown) => Boolean(id) && (slides.has(Number(id)) || (uses.get(Number(id)) ?? 0) > 1)

  for (const tile of tiles) {
    if (!shared(tile.media_id)) continue
    const file = mosaic[(Number(tile.order) - 1) % mosaic.length]
    const id = await upload(file)
    uses.set(Number(tile.media_id), (uses.get(Number(tile.media_id)) ?? 1) - 1)
    await db.execute(sql`UPDATE "site_texts_rels" SET "media_id" = ${id} WHERE "id" = ${tile.id}`)
  }

  for (const t of texts) {
    for (const [column, file] of singles) {
      if (!shared(t[column])) continue
      const id = await upload(file)
      uses.set(Number(t[column]), (uses.get(Number(t[column])) ?? 1) - 1)
      await db.execute(sql`UPDATE "site_texts" SET ${sql.raw(`"${column}"`)} = ${id} WHERE "id" = ${t.id}`)
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {}
