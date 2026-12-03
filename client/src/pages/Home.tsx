import {
  ArrowRight,
  Baby,
  Clock3,
  HeartPulse,
  MapPin,
  MessageCircle,
  ScanLine,
  Stethoscope,
} from "lucide-react";
import { Link } from "wouter";
import SiteLayout, { WhatsAppButton } from "@/components/SiteLayout";
import { FeatureStat, PageMeta, SectionHeading, SiteImage, TextLink } from "@/components/SiteSections";
import { clinic, serviceCategories } from "@/data/site";

const reasons = [
  {
    icon: Baby,
    title: "Options for different ages",
    description: "The service list includes children’s dentistry as well as consultations, preventive care, orthodontics, and other dental services.",
  },
  {
    icon: ScanLine,
    title: "Digital diagnostic services",
    description: "In-house digital periapical, panoramic, and lateral cephalometric X-rays are listed, with a CBCT option in the diagnostics range.",
  },
  {
    icon: Stethoscope,
    title: "A broad range of treatments",
    description: "Explore general, oral-surgery, orthodontic, restorative, cosmetic, and gum-treatment options in one service directory.",
  },
  {
    icon: MessageCircle,
    title: "A direct way to ask",
    description: "Send an appointment request on WhatsApp. The clinic replies directly to confirm availability; it is not an automatic booking.",
  },
];

export default function Home() {
  const featured = serviceCategories.filter((category) => category.featured && category.id !== "emergency");

  return (
    <SiteLayout>
      <PageMeta
        title="Rio Dental and Orthodontics | Dental Care in Nairobi"
        description="Explore dental consultations, children’s services, orthodontics, restorative and cosmetic care at Rio Dental on Murang’a Road, Nairobi. Request an appointment on WhatsApp."
      />
      <section className="hero-section">
        <SiteImage
          src="/images/img_9569-1280.webp"
          smallSrc="/images/img_9569-640.webp"
          alt="Exterior of Rio Dental and Orthodontics on Murang’a Road"
          className="hero-background"
          priority
          sizes="100vw"
        />
        <div className="page-container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span />RIO DENTAL</div>
            <h1>Dental care, thoughtfully considered.</h1>
            <p className="hero-lede">Consultations, digital diagnostics, children’s services and orthodontics at Showbe Plaza on Murang’a Road.</p>
            <div className="hero-actions">
              <WhatsAppButton>Request an appointment</WhatsAppButton>
              <Link className="button button--quiet" href="/services">Explore services <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <p className="booking-note">Send a WhatsApp enquiry to request a time. The clinic team will reply to confirm availability.</p>
          </div>
        </div>
      </section>

      <section className="clinic-essentials" aria-label="Important clinic information">
        <div className="page-container">
          <div className="clinic-essentials__heading">
            <div className="eyebrow"><span />PLAN YOUR VISIT</div>
            <h2>Key details at a glance</h2>
          </div>
          <div className="quick-facts quick-facts--prominent">
            <FeatureStat icon={Clock3} title="Open every day" detail="Monday–Sunday · 9:00 a.m.–6:00 p.m." />
            <FeatureStat icon={MapPin} title="Murang’a Road · Nairobi" detail="Showbe Plaza, Ground Floor, Block C · near Ola Petrol Station." />
            <FeatureStat icon={ScanLine} title="Digital imaging" detail="In-house digital X-rays, with a CBCT option." />
            <FeatureStat icon={HeartPulse} title="Urgent dental care" detail="Emergency dental services are available. Call for urgent enquiries." />
          </div>
        </div>
      </section>

      <section className="clinic-intro page-container" aria-labelledby="clinic-intro-title">
        <div className="clinic-intro__heading">
          <div className="eyebrow"><span />ABOUT RIO DENTAL</div>
          <h2 id="clinic-intro-title">Rio Dental and Orthodontics Ltd</h2>
        </div>
        <div className="clinic-intro__copy">
          <p>Rio Dental and Orthodontics Ltd is a dental clinic located at Showbe Plaza, Ground Floor, Block C on Murang’a Road in Nairobi, near Ola Petrol Station.</p>
          <p>The clinic’s listed services include consultations, general and preventive dentistry, children’s dentistry, orthodontics, oral surgery, restorative and cosmetic care, gum treatment, and emergency dental services. Digital diagnostic options include in-house periapical, panoramic and lateral cephalometric X-rays, as well as CBCT.</p>
          <p>The clinic is open Monday to Sunday from 9:00 a.m. to 6:00 p.m. Patients can send an appointment request by WhatsApp or call the clinic; the team confirms availability directly.</p>
        </div>
      </section>

      <section className="why-rio" aria-label="Why choose Rio Dental">
        <div className="page-container">
          <SectionHeading
            eyebrow="WHY CHOOSE RIO DENTAL"
            title="Care options and practical details in one place."
            description="A clear overview of the clinic’s services, location, imaging options, and appointment-request process."
          />
          <div className="why-rio__grid">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <article className="why-rio-card" key={title}>
                <span className="why-rio-card__number">0{index + 1}</span>
                <span className="why-rio-card__icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="meet-team-banner" aria-labelledby="meet-team-title">
        <SiteImage
          src="/images/img_9559-1280.webp"
          smallSrc="/images/img_9559-640.webp"
          alt="The Rio Dental team together at the clinic."
          className="meet-team-banner__image"
          sizes="100vw"
        />
        <div className="meet-team-banner__inner page-container">
          <div className="meet-team-banner__copy">
            <div className="eyebrow"><span />MEET THE TEAM</div>
            <h2 id="meet-team-title">Meet the Rio Dental team.</h2>
            <p>The team aims to make each visit clear, coordinated, and efficient—answering questions and guiding you to the next step. Message on WhatsApp to ask about services or request an appointment; the clinic will confirm availability.</p>
            <WhatsAppButton>Chat with the team</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="section-block section-services" id="services">
        <div className="page-container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="CARE OPTIONS"
              title="Find the care you’re looking for."
              description="Browse services offered at Rio Dental. For treatment advice or suitability, contact the clinic directly."
            />
            <TextLink href="/services">View all services</TextLink>
          </div>
          <div className="category-grid category-grid--home">
            {featured.slice(0, 6).map((category) => (
              <Link className="category-tile" href={`/services#${category.id}`} key={category.id}>
                <SiteImage
                  src={category.id === "consultations-diagnostics" ? "/images/img_9565-1280.webp" : category.image}
                  smallSrc={category.id === "consultations-diagnostics" ? "/images/img_9565-640.webp" : category.imageSmall}
                  alt={category.id === "consultations-diagnostics" ? "Digital dental imaging equipment at Rio Dental." : category.imageAlt}
                  className="category-tile__image"
                  sizes="(max-width: 380px) calc(50vw - 19px), (max-width: 640px) calc(50vw - 23px), (max-width: 880px) calc(50vw - 36px), (max-width: 1248px) calc(33.333vw - 33px), 383px"
                  lowPriority
                />
                <div className="category-tile__info">
                  <h3>{category.shortTitle}</h3>
                  <span className="category-tile__arrow"><ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block page-container split-copy-only">
        <div className="split-copy">
          <div className="eyebrow"><span />A CLEAR NEXT STEP</div>
          <h2>Start with a conversation.</h2>
          <p>Tell the clinic what kind of appointment you’re looking for. The team can respond with availability and confirm a suitable time.</p>
          <p className="digital-consultation-note"><ScanLine size={18} aria-hidden="true" />Digital dentistry consultations available</p>
          <div className="steps-list">
            <div><span>01</span><p><strong>Choose a service</strong><br />Browse the clinic’s care options.</p></div>
            <div><span>02</span><p><strong>Send a WhatsApp enquiry</strong><br />A short message opens with the service name.</p></div>
            <div><span>03</span><p><strong>Wait for confirmation</strong><br />The clinic replies to confirm the date and time.</p></div>
          </div>
          <WhatsAppButton>Message the clinic</WhatsAppButton>
          <p className="fine-print">A WhatsApp message is a request, not a confirmed booking. Please call for urgent enquiries.</p>
        </div>
      </section>

      <section className="children-feature section-block">
        <div className="page-container children-feature__grid">
          <div className="children-feature__copy">
            <div className="eyebrow eyebrow--light"><span />FOR YOUNG SMILES</div>
            <h2>Thoughtful options for growing smiles.</h2>
            <p>Preventive visits, primary-tooth care, and early interceptive services are all listed in the Services overview.</p>
            <Link className="button button--white" href="/services#children">Explore children’s services <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <SiteImage
            src="/images/img_9580-1280.webp"
            smallSrc="/images/img_9580-640.webp"
            alt="A smiling child seated with two dental professionals during a clinic visit."
            className="children-feature__image"
            sizes="(max-width: 380px) calc(100vw - 28px), (max-width: 640px) calc(100vw - 36px), 50vw"
          />
        </div>
      </section>

      <section className="section-block visit-band page-container">
        <div className="visit-band__copy">
          <div className="eyebrow"><span />PLAN YOUR VISIT</div>
          <h2>Find Rio Dental on Murang’a Road.</h2>
          <p>{clinic.address}</p>
          <div className="visit-band__details"><span><Clock3 size={17} />{clinic.hours}</span><a href={`tel:${clinic.phone}`}>Call {clinic.phoneDisplay}</a></div>
          <div className="hero-actions">
            <a className="button button--primary" href={clinic.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowRight size={17} /></a>
            <WhatsAppButton variant="outline">Ask a question</WhatsAppButton>
          </div>
        </div>
        <div className="visit-graphic" aria-label="Location details">
          <div className="map-grid"><span className="map-road map-road--one" /><span className="map-road map-road--two" /><span className="map-road map-road--three" /><span className="map-pin"><MapPin size={25} fill="currentColor" /></span></div>
          <div className="map-label"><MapPin size={17} /><span><strong>Rio Dental</strong><small>Showbe Plaza · Murang’a Road</small></span></div>
          <span className="map-disclaimer">Illustrative location graphic · open map directions</span>
        </div>
      </section>

      <section className="emergency-callout">
        <div className="page-container emergency-callout__inner">
          <div className="emergency-icon"><HeartPulse size={22} aria-hidden="true" /></div>
          <div><strong>Need urgent dental care?</strong><span>Emergency dental services are available. Call the clinic for urgent enquiries.</span></div>
          <a className="emergency-call" href={`tel:${clinic.phone}`}>Call {clinic.phoneDisplay}<ArrowRight size={16} /></a>
        </div>
      </section>
    </SiteLayout>
  );
}
