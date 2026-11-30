import Image from "next/image";
import { processPhotos } from "@/lib/content";
import { getDict } from "@/lib/i18n";

export default function Process({ locale }: { locale: string }) {
  const t = getDict(locale).process;
  return (
    <section className="process" id="process" data-tone="light" aria-labelledby="process-title">
      <h2 className="sr-only" id="process-title">
        {t.title}
      </h2>
      <ul className="process__grid">
        {processPhotos.map((src, i) => (
          <li key={src} className={`process__tile process__tile--${i + 1}`} data-reveal style={{ transitionDelay: `${0.06 * i}s` }}>
            <Image src={src} alt={t.alts[i] ?? ""} fill sizes={i === 2 || i === 5 ? "(max-width: 767px) 100vw, 42vw" : "(max-width: 767px) 50vw, 30vw"} />
          </li>
        ))}
      </ul>
    </section>
  );
}
