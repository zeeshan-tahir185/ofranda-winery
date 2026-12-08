import Image from "next/image";
import { logoPath, logoViewBox, rosePath, roseViewBox } from "@/lib/logo";

export function Logo({ className = "", title = "Crama Ofranda" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={logoViewBox} role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={logoPath} />
    </svg>
  );
}

export function Rose({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox={roseViewBox} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={rosePath} />
    </svg>
  );
}

export function EcocertMark({ className = "" }: { className?: string }) {
  return <img src="/media/logos/ecocert.svg" alt="ECOCERT" width={1728} height={1206} className={className} />;
}

export function EuLeaf({ className = "", code }: { className?: string; code?: string }) {
  return (
    <span className={`eu-leaf ${className}`}>
      <img src="/media/logos/eu-organic.svg" alt="EU organic" width={1920} height={1288} />
      {code && <span className="eu-leaf__code">{code}</span>}
    </span>
  );
}

export function BiodyvinMark({ className = "" }: { className?: string }) {
  return <img src="/media/logos/biodyvin.svg" alt="BIODYVIN" width={1401} height={1449} className={className} />;
}

export function CertBadge({ kind }: { kind: "bio" | "biodyvin" | "iso" }) {
  if (kind === "iso") return <Image src="/media/logos/iso-9001.png" alt="ISO 9001" width={400} height={300} sizes="80px" className="cert-img" />;
  return kind === "bio" ? (
    <Image src="/media/logos/bio-eu.png" alt="EU organic" width={400} height={300} sizes="80px" className="cert-img" />
  ) : (
    <Image src="/media/logos/biodyvin-badge.png" alt="BIODYVIN" width={400} height={300} sizes="80px" className="cert-img" />
  );
}

export function CertBadges({ biodynamic, code, className = "" }: { biodynamic?: boolean; code?: string; className?: string }) {
  if (!biodynamic && !code) return null;
  return (
    <div className={`badges ${className}`}>
      {biodynamic && <CertBadge kind="biodyvin" />}
      {code && (
        <span className="badges__bio">
          <CertBadge kind="bio" />
          <small>{code}</small>
        </span>
      )}
    </div>
  );
}
