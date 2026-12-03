import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import SiteLayout, { WhatsAppButton } from "@/components/SiteLayout";
import { PageIntro, PageMeta } from "@/components/SiteSections";
import { clinic } from "@/data/site";

export default function Contact() {
  return (
    <SiteLayout>
      <PageMeta title="Contact & Visit Rio Dental | Murang’a Road, Nairobi" description="Contact Rio Dental and Orthodontics Ltd by phone, email, or WhatsApp. Find opening hours and directions to Showbe Plaza, Murang’a Road, Nairobi." />
      <div className="page-hero page-hero--blue">
        <PageIntro eyebrow="CONTACT & VISIT" title="We’re on Murang’a Road." description="Call, email, or send a WhatsApp enquiry to Rio Dental. The clinic is at Showbe Plaza, near Ola Petrol Station." >
          <WhatsAppButton>Request an appointment</WhatsAppButton>
        </PageIntro>
      </div>
      <section className="section-block page-container contact-layout">
        <div className="contact-cards">
          <a className="contact-card contact-card--primary" href={`tel:${clinic.phone}`}>
            <span className="contact-card__icon"><Phone size={20} /></span><span className="contact-card__label">Call the clinic</span><strong>{clinic.phoneDisplay}</strong><small>Tap to call from your phone</small><ArrowRight size={17} className="contact-card__arrow" />
          </a>
          <a className="contact-card" href={`mailto:${clinic.email}`}>
            <span className="contact-card__icon"><Mail size={20} /></span><span className="contact-card__label">Email</span><strong>{clinic.email}</strong><small>Send a general enquiry</small><ArrowRight size={17} className="contact-card__arrow" />
          </a>
          <div className="contact-card contact-card--static">
            <span className="contact-card__icon"><Clock3 size={20} /></span><span className="contact-card__label">Opening hours</span><strong>Every day</strong><small>9:00 a.m.–6:00 p.m.</small>
          </div>
        </div>
        <div className="address-card">
          <div className="address-card__map">
            <div className="map-grid map-grid--large"><span className="map-road map-road--one" /><span className="map-road map-road--two" /><span className="map-road map-road--three" /><span className="map-pin"><MapPin size={25} fill="currentColor" /></span></div>
            <span className="map-disclaimer">Illustrative location graphic</span>
          </div>
          <div className="address-card__body">
            <div className="eyebrow"><span />FIND THE CLINIC</div>
            <h2>Rio Dental and Orthodontics Ltd</h2>
            <p>{clinic.address}</p>
            <a className="button button--primary" href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer">Open map directions <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>
      <section className="section-block section-soft">
        <div className="page-container emergency-contact">
          <div className="emergency-contact__icon"><Phone size={21} /></div>
          <div><div className="eyebrow"><span />URGENT ENQUIRIES</div><h2>Emergency dental services are available.</h2><p>For urgent enquiries, call the clinic directly. A WhatsApp message is not an emergency response line and does not confirm an appointment.</p></div>
          <a className="button button--dark" href={`tel:${clinic.phone}`}>Call now <ArrowRight size={16} /></a>
        </div>
      </section>
      <section className="section-block page-container whatsapp-explainer">
        <div><div className="eyebrow"><span />APPOINTMENT ENQUIRIES</div><h2>Message first, then wait for the clinic to confirm.</h2><p>WhatsApp opens with a short appointment request. The clinic team will reply with availability and confirm your date and time.</p></div>
        <WhatsAppButton>Open WhatsApp</WhatsAppButton>
      </section>
    </SiteLayout>
  );
}
