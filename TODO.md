# Rio Dental website — delivery outcomes

## 1. Public pages and confirmed clinic details
- [x] Use owner-provided clinic information: Rio Dental and Orthodontics Ltd; Showbe Plaza, Ground Floor, Block C, Murang’a Road, near Ola Petrol Station, Nairobi; +254710953377; riodentalandorthodontics@gmail.com; Monday–Sunday, 9:00 a.m.–6:00 p.m.
- [x] Deliver five public pages: Home, Services, About Us, Contact & Visit, and Privacy. Remove the standalone Orthodontics and Children’s Dentistry pages from the public navigation and route manifest; retain all orthodontic services on Services, and redirect legacy `/orthodontics` visits to the Services orthodontics section.
- [x] Keep the main brand/navigation header with Rio Dental identity; remove the repeated top strip showing opening hours and phone number so the website starts with the brand navigation.
- [x] Home includes clinic introduction, owner-confirmed service pathways, emergency dental-service availability, WhatsApp appointment-request actions, and location/opening-hour highlights.
- [x] Contact & Visit shows the provided address and hours, plus phone and email alternatives. Do not invent an exact map pin, clinic history, staff profiles, qualifications, pricing, insurance, reviews, or emergency response procedures.

## 2. Confirmed treatments and service pathways
- [x] Services overview includes dental consultation; digital dentistry consultation; in-house digital periapical, 2D panoramic, and lateral cephalometric X-rays; tooth extractions and surgical wisdom tooth removal; cleaning/scaling/polishing; root canal treatment; fillings; crowns and bridges; dental implants; gum treatment; veneers; and whitening/bleaching.
- [x] Include the full children’s service list on the Services page: cleaning/prophylaxis, primary tooth extraction, fluoride treatment, dental sealants, tooth filling, pulpotomies (baby root canals), early interceptive dentistry, space maintainers, stainless steel pediatric crowns, and Myo braces. Keep every confirmed treatment visible and remove the separate Children’s Dentistry page.
- [x] Services page includes the Orthodontics category and its treatments: interceptive dentistry using appliances, conventional/traditional braces, and clear aligners. Do not make unapproved treatment outcome claims.
- [x] Add Cone beam X-ray (CBCT) under Consultations & digital diagnostics.
- [x] Add root planing/deep cleaning, pocket reduction surgery, gum grafting for gum recession, crown lengthening, and bone grafting under Gum treatment.

## 3. WhatsApp appointment enquiry and alternate contact
- [x] Primary appointment actions open WhatsApp click-to-chat for +254710953377 with a short prefilled enquiry message; category- and treatment-level actions can prefill the relevant service.
- [x] Explain that a WhatsApp message is an appointment request and clinic staff must reply to confirm date and time. Do not imply instant confirmation or 24-hour monitoring.
- [x] Provide tap-to-call and email alternatives using +254710953377 and riodentalandorthodontics@gmail.com. Do not collect health details through a general website form.

## 4. Real topic photography, premium design, responsive behavior
- [x] Replace animated/generated illustrations with static photographic images directly relevant to the displayed dental topic; do not use GIFs or other animated imagery.
- [x] Use suitable commercial-use stock photography only as representative topic imagery; do not present stock subjects, premises, or equipment as Rio Dental’s actual staff, patients, or clinic. Keep the removed About-page “A note about images” section out of the site.
- [x] Improve first impression with a more striking, polished premium/classy visual treatment, while keeping dark grey, light blue, and white as the core brand colors.
- [x] Improve mobile/responsive performance with appropriately sized/compressed photos, efficient loading, and responsive layouts.
- [x] Add an accessible back-to-top control that appears after a modest amount of scrolling, and return the page to the top on route navigation; honor reduced-motion preferences and keep in-page service anchors working.
- [x] Do not use identifiable patient imagery or clinical records; avoid graphics or copy that imply guaranteed clinical outcomes.

## 5. About, privacy, and factual claims
- [x] Remove the “A note about images” block from the About page.
- [x] Keep the privacy information page and avoid unnecessary personal-data collection. The privacy copy is a draft that the clinic should review against its actual practices before publication.
- [x] Do not publish unapproved staff details, credentials, clinic history, reviews, prices, insurance information, outcome claims, or emergency procedures.

## 6. Official clinic logo in header
- [x] Use the supplied official logo in the header’s top-left brand area; keep “RIO DENTAL / AND ORTHODONTICS” clearly visible, preserve an accessible clinic name, and ensure it fits desktop and mobile layouts.

## 7. Site-wide floating WhatsApp action
- [x] Add a custom floating WhatsApp appointment-enquiry action through the shared layout so it appears on every public page and links to the clinic’s confirmed WhatsApp number with the existing prefilled general appointment message.
- [x] Make the action accessible and safe to open in a new tab; do not collect dental or health details on the website.
- [x] Keep it visible and usable on desktop and mobile without obscuring the sticky mobile contact bar or back-to-top control; respect mobile safe areas and reduced-motion settings.

## 8. Mobile speed and performance audit
- [x] Audit the production build—not only the development server—on throttled mobile conditions; record the test environment and key Lighthouse metrics and bundle/image transfer sizes.
- [x] Identify and optimize substantiated first-load bottlenecks while preserving the clinic’s content, WhatsApp/phone actions, visual quality, responsive image behavior, accessibility, and unpublished status.
- [x] Rerun equivalent mobile performance checks after any changes and deliver a concise report that separates repeatable lab measurements from unavailable real-user field data.

## 9. Homepage visibility and clinic introduction
- [x] Make the Home landing page more visible and prominent; include a factual two-to-three-paragraph description of Rio Dental in an appropriate Home-page section.
- [x] Add a “Why Choose Rio Dental” Home-page section. Keep reasons limited to confirmed services, location, digital diagnostics, and the direct WhatsApp enquiry process; do not invent credentials, outcomes, reviews, or other unconfirmed claims.
- [x] Make the Home-page key-information area substantially more prominent, including opening hours, location, in-house imaging, and urgent/emergency dental-service availability.
- [x] Increase supporting font sizes where needed for easier reading while preserving responsive behavior.

## 10. Linked treatment-detail pages
- [x] Make the individual options beneath service categories larger and easier to see and select.
- [x] Make every listed treatment option a working, keyboard-accessible link to its own treatment-detail page, including the expanded diagnostics, gum-treatment, children’s, and orthodontic options.
- [x] Give each treatment page a distinct patient-friendly explanation of what the service is, how it is typically performed, what a patient may expect, and relevant considerations/questions to discuss with the clinic.
- [x] Use sourced general educational information, link to its cited source, avoid individualized diagnosis or promises, and state that suitability and treatment decisions require direct consultation with the clinic.
- [x] Use fresh, relevant static photographs for the service-detail experience, distinct from existing website images; disclose that stock photos are representative and not Rio Dental’s staff, patients, equipment, or clinic.
- [x] Preserve clear WhatsApp appointment-request actions and useful links among related services.

## 11. Search-visible treatment routes and unpublished delivery
- [x] Provide all 36 known treatment URLs as generated static pages with meaningful treatment-specific initial HTML before application JavaScript runs, including route-specific titles, descriptions, Open Graph and Twitter metadata, page copy, and a representative topic image.
- [x] Generate the static detail pages from the same service-detail data used by React routes; keep the project static-only and do not invent an absolute canonical URL or social-image URL before the clinic’s public domain is configured.
- [x] Keep the website unpublished as requested. No production publishing or public deployment has been performed.


## 12. Page transition behavior
- [x] Remove the visible “Loading page” text during page transitions. Gently crossfade between the current page and the new page; show a text-free, page-shaped skeleton only when the new page remains unavailable after a short delay. Preserve screen-reader status, honor reduced-motion preferences, and keep page scroll/section-anchor behavior working.

## 13. Owner-provided clinic photography
- [x] Use all 21 photographs supplied in the owner ZIP in relevant website content; the About page has a labeled gallery and clinic-team lead image; the Home page and shared consultation, general-care, and children’s service cards use matching clinic photography.
- [x] Replace repetitive stock imagery where an owner photo is clearly relevant, while retaining sourced stock for specific procedures not depicted by the clinic photos.
- [x] Preserve original aspect ratios, produce responsive WebP sizes, and use alt text that describes the visible content without implying a specific treatment.
- [x] Keep the website unpublished.
- [x] Record the full source-photo mapping in `CLINIC_PHOTO_MAP.md`.
