import { ArrowRight, HeartPulse } from "lucide-react";
import SiteLayout, { WhatsAppButton } from "@/components/SiteLayout";
import { PageIntro, PageMeta, ServiceCard } from "@/components/SiteSections";
import { clinic, serviceCategories } from "@/data/site";

export default function Services() {
  return (
    <SiteLayout>
      <PageMeta title="Dental Services | Rio Dental Nairobi" description="Explore dental, orthodontic, children’s, restorative, cosmetic, diagnostic, and emergency dental services at Rio Dental in Nairobi." />
      <div className="page-hero page-hero--blue">
        <PageIntro eyebrow="OUR SERVICES" title="Care options for different dental needs." description="Explore the dental services offered at Rio Dental. Contact the clinic to ask about a consultation or request an appointment." >
          <WhatsAppButton>Request an appointment</WhatsAppButton>
        </PageIntro>
      </div>
      <section className="section-block page-container services-page-intro">
        <p className="booking-note booking-note--large">Send us a WhatsApp message to request an appointment. The clinic team will reply to confirm an available date and time.</p>
        <div className="service-overview-grid">
          {serviceCategories.map((category, index) => (
            <ServiceCard category={category} key={category.id} priority={index === 0} />
          ))}
        </div>
      </section>
      <section className="service-contact-band">
        <div className="page-container service-contact-band__inner">
          <div className="service-contact-icon"><HeartPulse size={22} aria-hidden="true" /></div>
          <div><h2>Looking for urgent dental care?</h2><p>Emergency dental services are available. Call the clinic for urgent enquiries.</p></div>
          <a className="button button--dark" href={`tel:${clinic.phone}`}>Call {clinic.phoneDisplay}<ArrowRight size={16} /></a>
        </div>
      </section>
    </SiteLayout>
  );
}
