import serviceDetailData from "./serviceDetails.json";

export type ServiceDetail = {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryTitle: string;
  summary: string;
  whatItIs: string;
  howItWorks: string;
  whatToExpect: string;
  considerations: string;
  sourceTitle: string;
  sourceUrl: string;
  image: string;
  imageSmall: string;
  imageAlt: string;
  photoNote?: string;
  imageWidth: number;
  imageHeight: number;
};

export const serviceDetails = serviceDetailData as ServiceDetail[];

if (serviceDetails.length !== 36) {
  throw new Error(`Expected 36 service-detail records, found ${serviceDetails.length}.`);
}

export const serviceDetailsById = Object.fromEntries(
  serviceDetails.map((detail) => [detail.id, detail]),
) as Record<string, ServiceDetail>;


export function servicePageTitle(title: string): string {
  const standard = `${title} | Rio Dental Nairobi`;
  return standard.length < 30 ? `${title} | Rio Dental in Nairobi` : standard;
}
