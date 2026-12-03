import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Baby,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCategory, TreatmentOption } from "@/data/site";
import { WhatsAppButton } from "@/components/SiteLayout";
import { Link } from "wouter";

type PageMetaProps = {
  title: string;
  description: string;
  ogType?: "website" | "article";
  noindex?: boolean;
};

export function PageMeta({ title, description, ogType = "website", noindex = false }: PageMetaProps) {
  useEffect(() => {
    document.title = title;
    const upsertMeta = (attribute: "name" | "property", key: string, value: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.content = value;
    };
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:site_name", "Rio Dental and Orthodontics Ltd");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("name", "twitter:card", "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) upsertMeta("name", "robots", "noindex,nofollow");
    else if (robots?.content.includes("noindex")) robots.remove();
  }, [description, noindex, ogType, title]);
  return null;
}

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro page-container">
      <div className="eyebrow"><span />{eyebrow}</div>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <div className="eyebrow"><span />{eyebrow}</div>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function SiteImage({
  src,
  smallSrc,
  alt,
  width,
  height,
  className = "",
  priority = false,
  lowPriority = false,
  sizes = "(max-width: 380px) calc(100vw - 28px), (max-width: 576px) calc(100vw - 36px), (max-width: 640px) 540px, (max-width: 880px) calc(50vw - 36px), (max-width: 1248px) calc(33.333vw - 32px), 384px",
}: {
  src: string;
  smallSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  lowPriority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src, smallSrc]);
  const imageBase = src.endsWith("-1280.webp") ? src.replace("-1280.webp", "") : undefined;
  const srcSet = smallSrc
    ? imageBase
      ? `${imageBase}-384.webp 384w, ${smallSrc} 640w, ${imageBase}-768.webp 768w, ${imageBase}-1024.webp 1024w, ${src} 1280w`
      : `${smallSrc} 640w, ${src} 1280w`
    : undefined;

  return (
    <div className={`site-image ${className}`.trim()}>
      {src && !failed ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : lowPriority ? "low" : "auto"}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="image-fallback" role="img" aria-label={`${alt} photo unavailable`}><span>R</span></div>
      )}
    </div>
  );
}

export function treatmentIconFor(treatment: string): LucideIcon {
  const label = treatment.toLowerCase();
  if (label.includes("x-ray") || label.includes("digital dentistry")) return ScanLine;
  if (label.includes("child") || label.includes("pediatric") || label.includes("primary") || label.includes("pulpotom") || label.includes("myo")) return Baby;
  if (label.includes("extraction") || label.includes("wisdom") || label.includes("surgery")) return Syringe;
  if (label.includes("brace") || label.includes("aligner") || label.includes("orthodont") || label.includes("interceptive") || label.includes("space maintainer")) return Smile;
  if (label.includes("gum")) return HeartPulse;
  if (label.includes("root canal") || label.includes("crown") || label.includes("bridge") || label.includes("implant") || label.includes("filling")) return Stethoscope;
  if (label.includes("veneer") || label.includes("whitening") || label.includes("cosmetic")) return Sparkles;
  if (label.includes("clean") || label.includes("scal") || label.includes("polish") || label.includes("fluoride") || label.includes("sealant") || label.includes("prophylaxis")) return ShieldCheck;
  if (label.includes("emergency")) return HeartPulse;
  if (label.includes("consultation")) return Activity;
  return Smile;
}

function TreatmentList({ treatments }: { treatments: TreatmentOption[] }) {
  return (
    <ul className="treatment-list">
      {treatments.map(({ id, label }) => {
        const Icon = treatmentIconFor(label);
        return (
          <li key={id}>
            <Link className="treatment-list__link" href={`/services/${id}`} aria-label={`Read about ${label}`}>
              <span className="treatment-list__visual" aria-hidden="true"><Icon size={15} strokeWidth={1.8} /></span>
              <span className="treatment-list__label">{label}</span>
              <ArrowRight className="treatment-list__arrow" size={16} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ServiceCard({
  category,
  compact = false,
  priority = false,
}: {
  category: ServiceCategory;
  compact?: boolean;
  priority?: boolean;
}) {
  const Icon: LucideIcon = category.icon;
  const treatments = compact ? category.treatments.slice(0, 4) : category.treatments;
  const hiddenCount = category.treatments.length - treatments.length;

  return (
    <article className={`service-card${compact ? " service-card--compact" : ""}`} id={category.id}>
      <SiteImage src={category.image} smallSrc={category.imageSmall} alt={category.imageAlt} className="service-card__image" priority={priority} />
      <div className="service-card__body">
        <div className="service-card__icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></div>
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <TreatmentList treatments={treatments} />
        {hiddenCount > 0 && <p className="more-treatments">Plus {hiddenCount} more services</p>}
        <WhatsAppButton service={category.shortTitle} variant="outline" className="service-card__cta">
          Ask about this service
        </WhatsAppButton>
      </div>
    </article>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowRight size={16} aria-hidden="true" /></Link>;
}

export function FeatureStat({ icon: Icon, title, detail }: { icon: LucideIcon; title: string; detail: string }) {
  return (
    <div className="feature-stat">
      <span className="feature-stat__icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
      <div><strong>{title}</strong><span>{detail}</span></div>
    </div>
  );
}
