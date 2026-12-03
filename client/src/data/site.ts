import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Baby,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
} from "lucide-react";

export const clinic = {
  name: "Rio Dental and Orthodontics Ltd",
  shortName: "Rio Dental",
  phone: "+254710953377",
  phoneDisplay: "+254 710 953377",
  email: "riodentalandorthodontics@gmail.com",
  address: "Showbe Plaza, Ground Floor, Block C, Murang’a Road, near Ola Petrol Station, Nairobi",
  addressShort: "Showbe Plaza, Ground Floor, Block C, Murang’a Road",
  hours: "Monday–Sunday, 9:00 a.m.–6:00 p.m.",
  whatsappNumber: "254710953377",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Showbe+Plaza+Ground+Floor+Block+C+Murang%27a+Road+near+Ola+petrol+station+Nairobi+Kenya",
};

export function whatsappUrl(service?: string) {
  const message = service
    ? `Hello Rio Dental, I’d like to request an appointment about ${service}. Please let me know what times are available.`
    : "Hello Rio Dental, I’d like to request an appointment. Please let me know what times are available.";
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type TreatmentOption = {
  id: string;
  label: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageSmall: string;
  imageAlt: string;
  icon: LucideIcon;
  treatments: TreatmentOption[];
  featured?: boolean;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "consultations-diagnostics",
    title: "Consultations & digital diagnostics",
    shortTitle: "Consultations & diagnostics",
    description:
      "Dental and digital dentistry consultations, in-house digital X-ray services, and a CBCT option.",
    image: "/images/img_9568-1280.webp",
    imageSmall: "/images/img_9568-640.webp",
    imageAlt: "Dental professionals and a patient review a panoramic X-ray on a screen.",
    icon: ScanLine,
    treatments: [
      { id: "dental-consultation", label: "Dental consultation" },
      { id: "digital-dentistry-consultation", label: "Digital dentistry consultation" },
      { id: "digital-periapical-xray", label: "Digital periapical X-ray" },
      { id: "panoramic-xray", label: "2D panoramic X-ray" },
      { id: "lateral-cephalometric-xray", label: "Lateral cephalometric X-ray" },
      { id: "cbct", label: "Cone beam X-ray (CBCT)" },
    ],
    featured: true,
  },
  {
    id: "general-preventive",
    title: "General & preventive dentistry",
    shortTitle: "General & preventive",
    description:
      "Routine dental care, including professional cleaning, scaling and polishing, and tooth fillings.",
    image: "/images/img_9561-1280.webp",
    imageSmall: "/images/img_9561-640.webp",
    imageAlt: "A dentist examines a patient during a visit to a modern dental clinic.",
    icon: ShieldCheck,
    treatments: [
      { id: "teeth-cleaning", label: "Teeth cleaning" },
      { id: "scaling-polishing", label: "Scaling and polishing" },
      { id: "tooth-filling", label: "Tooth filling" },
    ],
    featured: true,
  },
  {
    id: "oral-surgery",
    title: "Oral surgery",
    shortTitle: "Oral surgery",
    description:
      "Tooth extractions, including surgical removal of wisdom teeth.",
    image: "/images/oral-surgery-1280.webp",
    imageSmall: "/images/oral-surgery-640.webp",
    imageAlt: "A dentist discusses dental X-ray scans during an oral-surgery consultation.",
    icon: Syringe,
    treatments: [
      { id: "tooth-extraction", label: "Tooth extractions" },
      { id: "wisdom-tooth-removal", label: "Surgical wisdom tooth removal" },
    ],
    featured: true,
  },
  {
    id: "children",
    title: "Children’s dentistry",
    shortTitle: "Children’s dentistry",
    description:
      "A broad range of dental and early interceptive services for children.",
    image: "/images/img_9577-1280.webp",
    imageSmall: "/images/img_9577-640.webp",
    imageAlt: "A smiling child meets a dentist during a dental check-up.",
    icon: Baby,
    treatments: [
      { id: "children-cleaning-prophylaxis", label: "Cleaning and prophylaxis" },
      { id: "primary-tooth-extraction", label: "Primary tooth extraction" },
      { id: "fluoride-treatment", label: "Fluoride treatment" },
      { id: "dental-sealants", label: "Dental sealants" },
      { id: "pediatric-filling", label: "Children’s tooth filling" },
      { id: "pulpotomy", label: "Pulpotomies (baby tooth pulp treatment)" },
      { id: "early-interceptive-dentistry", label: "Early interceptive dentistry" },
      { id: "space-maintainers", label: "Space maintainers" },
      { id: "stainless-steel-crowns", label: "Stainless steel pediatric crowns" },
      { id: "myo-braces", label: "Myo braces" },
    ],
    featured: true,
  },
  {
    id: "orthodontics",
    title: "Orthodontics & teeth alignment",
    shortTitle: "Orthodontics",
    description:
      "Orthodontic consultations and alignment options, including appliances, traditional braces, and clear aligners.",
    image: "/images/img_9565-1280.webp",
    imageSmall: "/images/img_9565-640.webp",
    imageAlt: "Digital dental imaging equipment at Rio Dental.",
    icon: Smile,
    treatments: [
      { id: "orthodontic-interceptive-appliances", label: "Interceptive dentistry using appliances" },
      { id: "traditional-braces", label: "Conventional / traditional braces" },
      { id: "clear-aligners", label: "Clear aligners" },
    ],
    featured: true,
  },
  {
    id: "restorative",
    title: "Restorative dentistry",
    shortTitle: "Restorative dentistry",
    description:
      "Treatment options include root canal treatment, dental crowns, bridges, and implants.",
    image: "/images/img_9562-1280.webp",
    imageSmall: "/images/img_9562-640.webp",
    imageAlt: "Dentist explaining care options to a patient at Rio Dental.",
    icon: Stethoscope,
    treatments: [
      { id: "root-canal", label: "Root canal treatment" },
      { id: "dental-crowns", label: "Dental crowns" },
      { id: "dental-bridges", label: "Dental bridges" },
      { id: "dental-implants", label: "Dental implants" },
    ],
    featured: true,
  },
  {
    id: "cosmetic",
    title: "Cosmetic dentistry",
    shortTitle: "Cosmetic dentistry",
    description:
      "Cosmetic dental services include veneers and teeth whitening or bleaching.",
    image: "/images/img_9564-1280.webp",
    imageSmall: "/images/img_9564-640.webp",
    imageAlt: "Patient speaking with a dental professional during a clinic visit.",
    icon: Sparkles,
    treatments: [
      { id: "veneers", label: "Veneers" },
      { id: "teeth-whitening", label: "Teeth whitening / bleaching" },
    ],
  },
  {
    id: "gum-treatment",
    title: "Gum treatment",
    shortTitle: "Gum treatment",
    description:
      "Gum treatment options include deeper cleaning and several procedures; suitability depends on an individual assessment.",
    image: "/images/gum-treatment-1280.webp",
    imageSmall: "/images/gum-treatment-640.webp",
    imageAlt: "A dentist examines a patient’s mouth during an oral-health visit.",
    icon: Activity,
    treatments: [
      { id: "root-planing", label: "Root planing / deep cleaning" },
      { id: "pocket-reduction-surgery", label: "Pocket reduction surgery" },
      { id: "gum-grafting", label: "Gum grafting for gum recession" },
      { id: "crown-lengthening", label: "Crown lengthening" },
      { id: "bone-grafting", label: "Bone grafting" },
    ],
  },
  {
    id: "emergency",
    title: "Emergency dental services",
    shortTitle: "Emergency care",
    description:
      "Emergency dental services are available. Call the clinic for urgent enquiries.",
    image: "/images/emergency-1280.webp",
    imageSmall: "/images/emergency-640.webp",
    imageAlt: "A woman touches her cheek while experiencing tooth pain.",
    icon: HeartPulse,
    treatments: [
      { id: "emergency-dental-services", label: "Emergency dental services" },
    ],
    featured: true,
  },
];

export const orthodonticTreatments =
  serviceCategories.find((item) => item.id === "orthodontics")!.treatments;
