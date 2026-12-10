import { mapUrl, telHref } from "@/lib/content";
import { getSocialLinks } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import LangMenu from "./LangMenu";
import { CertBadge, Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TiktokIcon, YoutubeIcon } from "./Icons";

const icons = { Instagram: InstagramIcon, Facebook: FacebookIcon, YouTube: YoutubeIcon, TikTok: TiktokIcon };

export default async function Footer({ locale }: { locale: string }) {
  const social = await getSocialLinks();
  const link = (path: string) => `/${locale}${path}`;
  const t = getDict(locale);
  const f = t.footer;
  return (
    <footer className="footer" id="contact" data-tone="dark">
      <div className="footer__cols">
        <div className="footer__col footer__col--brand">
          <Logo className="footer__logo" />
          <p className="footer__tagline">{t.company.tagline}</p>
          <p>{t.company.about}</p>
          <div className="footer__legal-block">
            <p>
              <strong>{t.company.brandName}</strong>
              <br />
              {t.company.companyName}
              <br />
              {t.company.IDNO}
            </p>
            <p>
              <a href={mapUrl} target="_blank" rel="noreferrer" className="footer__map">
                <PinIcon className="ico" />
                <span>
                  {t.company.address.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </span>
              </a>
            </p>
          </div>
          <a href={telHref(t.company.phone)}>
            <PhoneIcon className="ico" />
            {f.phone}: {t.company.phone}
          </a>
          <a href={`mailto:${t.company.email}`}>
            <MailIcon className="ico" />
            {t.company.email}
          </a>
          <div className="footer__responsible">
            <p className="footer__heading">{f.responsible[0]}</p>
            <p>{f.responsible[1]}</p>
          </div>
        </div>

        <div className="footer__col">
          <p className="footer__heading">{f.useful}</p>
          <a href={link("/our-story")}>{f.about}</a>
          <a href={link("/certifications")}>{f.certifications}</a>
          <a href={link("/wines")}>{f.wines}</a>
          <a href={link("/news")}>{f.news}</a>
          <a href={link("/privacy-policy")}>{f.privacy}</a>
          <a href={link("/cookie-policy")}>{f.cookies}</a>
        </div>

        <div className="footer__col">
          <p className="footer__heading">{f.social}</p>
          <div className="footer__social">
            {social.map((s) => {
              const Icon = icons[s.label as keyof typeof icons];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <Icon className="ico" />
                </a>
              );
            })}
          </div>
          <LangMenu locale={locale} label={t.ui.language} className="lang--footer" />
          <div className="footer__certs">
            <p className="footer__heading">{t.wine.page.certification}</p>
            <div className="footer__cert">
              <CertBadge kind="bio" />
              <span>
                {f.certs[0][0]}
                {f.certs[0][1].split(" \u00b7 ").map((part) => (
                  <b key={part}>{part.replace(/-/g, "\u2011")}</b>
                ))}
              </span>
            </div>
            <div className="footer__cert">
              <CertBadge kind="biodyvin" />
              <span>
                {f.certs[1][0]}
                <b>{f.certs[1][1]}</b>
              </span>
            </div>
            <div className="footer__cert">
              <CertBadge kind="iso" />
              <span>
                {f.certs[2][0]}
                <b>{f.certs[2][1]}</b>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>{/(19|20)\d{2}/.test(f.copyright) ? f.copyright : `${f.copyright} ${new Date().getFullYear()}`}</span>
        <span className="footer__legal">
          <a href={link("/cookie-policy")} data-cookie-settings>
            {f.cookieSettings}
          </a>
        </span>
      </div>

      <div className="footer__giant" aria-hidden="true">
        Ofranda
      </div>
    </footer>
  );
}
