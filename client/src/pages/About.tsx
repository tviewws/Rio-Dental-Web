import { Clock3, MapPin, ScanLine, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import SiteLayout, { WhatsAppButton } from "@/components/SiteLayout";
import { FeatureStat, PageIntro, PageMeta, SectionHeading, SiteImage } from "@/components/SiteSections";
import { clinic, serviceCategories } from "@/data/site";

const clinicPhotos = [
  ["img_9559", "Rio Dental team in the clinic"], ["img_9560", "Rio Dental team at the clinic"],
  ["img_9561", "Patient receiving chairside dental care"], ["img_9562", "Dentist explaining care to a patient"],
  ["img_9563", "Patient speaking with a dental professional"], ["img_9564", "Dental team supporting a patient"],
  ["img_9565", "Dental imaging equipment at Rio Dental"], ["img_9567", "Digital dental image displayed for review"],
  ["img_9568", "Dental team member beside imaging equipment"], ["img_9569", "Rio Dental clinic exterior"],
  ["img_9570", "Rio Dental reception and welcome area"], ["img_9571", "Reception area at Rio Dental"],
  ["img_9572", "Rio Dental clinical team"], ["img_9573", "Clinic interior at Rio Dental"],
  ["img_9574", "Rio Dental waiting and reception area"], ["img_9575", "Child-friendly area at Rio Dental"],
  ["img_9576", "Young patient in the clinic play area"], ["img_9577", "Child receiving dental care"],
  ["img_9578", "Young patient discussing dental care"], ["img_9579", "Young patient during a clinic visit"],
  ["img_9580", "Child smiling during a dental visit"],
] as const;

export default function About() {
  const diagnostics = serviceCategories.find((category) => category.id === "consultations-diagnostics")!;
  return (
    <SiteLayout>
      <PageMeta title="About Rio Dental and Orthodontics | Nairobi" description="Learn about Rio Dental and Orthodontics Ltd, a dental clinic located at Showbe Plaza on Murang’a Road in Nairobi." />
      <div className="page-hero page-hero--blue">
        <PageIntro eyebrow="ABOUT RIO DENTAL" title="Rio Dental on Murang’a Road." description="Rio Dental and Orthodontics Ltd is located at Showbe Plaza on Murang’a Road and offers dental consultations, diagnostics, children’s dentistry, orthodontics, and more.">
          <WhatsAppButton>Contact the clinic</WhatsAppButton>
        </PageIntro>
      </div>
      <section className="section-block page-container about-intro-grid">
        <div className="about-intro-copy">
          <div className="eyebrow"><span />THE CLINIC</div>
          <h2>Explore care options and ask what’s right for you.</h2>
          <p>The clinic’s services include dental consultations and in-house X-rays, general and preventive care, oral surgery, children’s services, orthodontics, restorative dentistry, cosmetic dentistry, gum treatment, and emergency dental services.</p>
          <p>For advice about a particular treatment, contact Rio Dental directly. The website is an introduction to services and is not a substitute for an individual dental assessment.</p>
          <Link className="text-link" href="/services">Explore all services</Link>
        </div>
        <SiteImage src="/images/img_9560-1280.webp" smallSrc="/images/img_9560-640.webp" alt="Rio Dental team at the clinic" className="about-intro-image" sizes="(max-width: 380px) calc(100vw - 28px), (max-width: 640px) calc(100vw - 36px), 50vw" />
      </section>
      <section className="section-block page-container clinic-photo-gallery">
        <SectionHeading eyebrow="RIO DENTAL IN PICTURES" title="Our people, clinic and patient spaces." />
        <div className="clinic-photo-gallery__grid">
          {clinicPhotos.map(([id, alt]) => <figure className="clinic-photo-gallery__item" key={id}>
            <SiteImage src={`/images/${id}-1280.webp`} smallSrc={`/images/${id}-640.webp`} alt={alt} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" />
            <figcaption>{alt}</figcaption>
          </figure>)}
        </div>
      </section>
      <section className="section-block section-soft">
        <div className="page-container">
          <SectionHeading eyebrow="AT A GLANCE" title="Useful details for your visit." />
          <div className="facts-grid">
            <FeatureStat icon={MapPin} title="Location" detail="Showbe Plaza, Ground Floor, Block C, Murang’a Road" />
            <FeatureStat icon={Clock3} title="Opening hours" detail={clinic.hours} />
            <FeatureStat icon={ScanLine} title="In-house X-rays" detail="Digital periapical, panoramic, and lateral cephalometric imaging" />
            <FeatureStat icon={ShieldCheck} title="Emergency services" detail="Emergency dental services are available" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
