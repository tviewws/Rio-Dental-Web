import { ArrowRight, BookOpenText, ExternalLink, HeartPulse, Phone } from "lucide-react";
import { Link, useRoute } from "wouter";
import SiteLayout, { WhatsAppButton } from "@/components/SiteLayout";
import { PageMeta, SectionHeading, SiteImage } from "@/components/SiteSections";
import { clinic, serviceCategories } from "@/data/site";
import { serviceDetails, serviceDetailsById, servicePageTitle } from "@/data/serviceDetails";

export default function ServiceDetail() {
  const [matches, params] = useRoute("/services/:serviceSlug");
  const detail = matches && params?.serviceSlug ? serviceDetailsById[params.serviceSlug] : undefined;

  if (!detail) {
    return (
      <SiteLayout>
        <PageMeta title="Service not found | Rio Dental Nairobi" description="Explore dental services offered by Rio Dental in Nairobi." noindex />
        <section className="page-container not-found">
          <span className="not-found__icon"><HeartPulse size={25} aria-hidden="true" /></span>
          <div className="eyebrow"><span />RIO DENTAL SERVICES</div>
          <h1>We couldn’t find that service.</h1>
          <p>Browse the clinic’s current service list or contact Rio Dental to ask a question.</p>
          <Link className="button button--primary" href="/services">View all services <ArrowRight size={17} aria-hidden="true" /></Link>
        </section>
      </SiteLayout>
    );
  }

  const category = serviceCategories.find((item) => item.id === detail.categoryId);
  const related = serviceDetails
    .filter((item) => item.categoryId === detail.categoryId && item.id !== detail.id)
    .slice(0, 3);

  return (
    <SiteLayout>
      <PageMeta title={servicePageTitle(detail.title)} description={detail.summary} ogType="article" />
      <section className="service-detail-hero">
        <div className="page-container">
          <nav className="service-detail-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ArrowRight size={14} aria-hidden="true" />
            <Link href="/services">Services</Link>
            <ArrowRight size={14} aria-hidden="true" />
            <span aria-current="page">{detail.title}</span>
          </nav>
          <div className="service-detail-hero__grid">
            <div className="service-detail-copy">
              <div className="eyebrow"><span />{category?.title ?? "DENTAL SERVICES"}</div>
              <h1>{detail.title}</h1>
              <p className="service-detail-summary">{detail.summary}</p>
              <WhatsAppButton service={detail.title}>Request an appointment</WhatsAppButton>
              <p className="service-detail-request-note">A WhatsApp message is an appointment request; the clinic confirms availability directly.</p>
            </div>
            <div className="service-detail-visual">
              <SiteImage
                src={detail.image}
                smallSrc={detail.imageSmall}
                alt={detail.imageAlt}
                width={detail.imageWidth}
                height={detail.imageHeight}
                className="service-detail-image"
                priority
                sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 880px) 45vw, 540px"
              />
              <p className="service-detail-photo-note">{detail.photoNote ?? "Representative stock photo; not a photograph of Rio Dental’s clinic, patients, or team."}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block page-container service-detail-content">
        <div className="service-detail-layout">
          <article className="service-detail-main">
            <section className="service-detail-block">
              <h2>What it is</h2>
              <p>{detail.whatItIs}</p>
            </section>
            <section className="service-detail-block">
              <h2>How it is generally done</h2>
              <p>{detail.howItWorks}</p>
            </section>
            <section className="service-detail-block">
              <h2>What to expect</h2>
              <p>{detail.whatToExpect}</p>
            </section>
            <section className="service-detail-block service-detail-block--last">
              <h2>What to discuss with the dentist</h2>
              <p>{detail.considerations}</p>
            </section>
            <p className="service-detail-disclaimer">This is general educational information, not a diagnosis or personal treatment recommendation. A dentist can assess your needs and explain options specific to you.</p>
            <a className="service-detail-source" href={detail.sourceUrl} target="_blank" rel="noopener noreferrer">
              <BookOpenText size={18} aria-hidden="true" />
              <span>General information: <strong>{detail.sourceTitle}</strong></span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </article>

          <aside className="service-detail-aside" aria-label="Contact Rio Dental about this service">
            <div className="service-detail-card">
              <div className="eyebrow"><span />A NEXT STEP</div>
              <h2>Have a question?</h2>
              <p>Contact the clinic to ask about this service and request an appointment. The team will confirm available times.</p>
              <WhatsAppButton service={detail.title}>Ask on WhatsApp</WhatsAppButton>
              <a className="service-detail-phone" href={`tel:${clinic.phone}`}><Phone size={16} aria-hidden="true" /> Call {clinic.phoneDisplay}</a>
              <div className="service-detail-hours"><strong>Clinic hours</strong><span>{clinic.hours}</span></div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="service-detail-related section-soft">
          <div className="page-container">
            <SectionHeading eyebrow={category?.shortTitle ?? "RELATED SERVICES"} title="You may also want to explore" description="These are other options in the same service category." />
            <div className="service-detail-related__grid">
              {related.map((item) => (
                <Link className="service-detail-related-card" href={`/services/${item.slug}`} key={item.id}>
                  <span>{item.title}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                  <p>{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
