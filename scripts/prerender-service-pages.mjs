import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "dist", "public");
const templatePath = path.join(outputRoot, "index.html");
const dataPath = path.join(projectRoot, "client", "src", "data", "serviceDetails.json");
const expectedCount = 36;

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function setMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*>`, "i");
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}

function setTitle(html, value) {
  const title = `<title>${escapeHtml(value)}</title>`;
  return /<title>[^<]*<\/title>/i.test(html)
    ? html.replace(/<title>[^<]*<\/title>/i, title)
    : html.replace("</head>", `  ${title}\n  </head>`);
}

function appointmentUrl(title) {
  const message = `Hello Rio Dental, I’d like to request an appointment about ${title}. Please let me know what times are available.`;
  return `https://wa.me/254710953377?text=${encodeURIComponent(message)}`;
}

function titleFor(detail) {
  const standard = `${detail.title} | Rio Dental Nairobi`;
  return standard.length < 30 ? `${detail.title} | Rio Dental in Nairobi` : standard;
}

function descriptionFor(detail) {
  const base = detail.summary.trim();
  const full = base.length < 65 ? `${base} Learn what to expect and what to ask Rio Dental.` : base;
  return full.length > 158 ? `${full.slice(0, 155).trimEnd()}…` : full;
}

function sourceLink(detail) {
  const source = new URL(detail.sourceUrl);
  if (source.protocol !== "https:") throw new Error(`Non-HTTPS clinical source URL for ${detail.id}`);
  return `<a class="service-detail-source" href="${escapeHtml(source.href)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span><span>General information: <strong>${escapeHtml(detail.sourceTitle)}</strong></span></a>`;
}

function relatedCards(detail, records) {
  return records
    .filter((item) => item.categoryId === detail.categoryId && item.id !== detail.id)
    .slice(0, 3)
    .map((item) => `<a class="service-detail-related-card" href="/services/${escapeHtml(item.slug)}"><span>${escapeHtml(item.title)}</span><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg><p>${escapeHtml(item.summary)}</p></a>`)
    .join("\n");
}

function pageBody(detail, records) {
  const base = detail.image.replace("-1280.webp", "");
  const srcSet = [384, 640, 768, 1024, 1280].map((width) => `${base}-${width}.webp ${width}w`).join(", ");
  const whatsapp = appointmentUrl(detail.title);
  const related = relatedCards(detail, records);
  return `
<header class="site-header">
  <div class="page-container site-header__inner">
    <a class="brand brand--header" href="/" aria-label="Rio Dental and Orthodontics home">
      <img class="brand-logo" src="/images/rio-dental-logo-138.webp" srcset="/images/rio-dental-logo-138.webp 1x, /images/rio-dental-logo-276.webp 2x, /images/rio-dental-logo-414.webp 3x" alt="Rio Dental and Orthodontics" width="138" height="73" />
    </a>
    <nav id="primary-navigation" class="main-nav" aria-label="Main navigation">
      <a href="/">Home</a><a href="/services">Services</a><a href="/orthodontics">Orthodontics</a><a href="/about">About</a><a href="/contact">Contact</a>
      <a class="button button--primary nav-booking" href="${whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    </nav>
  </div>
</header>
<main>
  <section class="service-detail-hero">
    <div class="page-container">
      <nav class="service-detail-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/services">Services</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(detail.title)}</span></nav>
      <div class="service-detail-hero__grid">
        <div class="service-detail-copy">
          <div class="eyebrow"><span></span>${escapeHtml(detail.categoryTitle)}</div>
          <h1>${escapeHtml(detail.title)}</h1>
          <p class="service-detail-summary">${escapeHtml(detail.summary)}</p>
          <a class="button button--primary" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Request an appointment <span aria-hidden="true">↗</span></a>
          <p class="service-detail-request-note">A WhatsApp message is an appointment request; the clinic confirms availability directly.</p>
        </div>
        <div class="service-detail-visual">
          <div class="site-image service-detail-image"><img src="${escapeHtml(detail.image)}" srcset="${escapeHtml(srcSet)}" sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 880px) 45vw, 540px" alt="${escapeHtml(detail.imageAlt)}" width="${detail.imageWidth}" height="${detail.imageHeight}" loading="eager" decoding="async" fetchpriority="high" /></div>
          <p class="service-detail-photo-note">${escapeHtml(detail.photoNote ?? "Representative stock photo; not a photograph of Rio Dental’s clinic, patients, or team.")}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section-block page-container service-detail-content">
    <div class="service-detail-layout">
      <article class="service-detail-main">
        <section class="service-detail-block"><h2>What it is</h2><p>${escapeHtml(detail.whatItIs)}</p></section>
        <section class="service-detail-block"><h2>How it is generally done</h2><p>${escapeHtml(detail.howItWorks)}</p></section>
        <section class="service-detail-block"><h2>What to expect</h2><p>${escapeHtml(detail.whatToExpect)}</p></section>
        <section class="service-detail-block service-detail-block--last"><h2>What to discuss with the dentist</h2><p>${escapeHtml(detail.considerations)}</p></section>
        <p class="service-detail-disclaimer">This is general educational information, not a diagnosis or personal treatment recommendation. A dentist can assess your needs and explain options specific to you.</p>
        ${sourceLink(detail)}
      </article>
      <aside class="service-detail-aside" aria-label="Contact Rio Dental about this service">
        <div class="service-detail-card"><div class="eyebrow"><span></span>A NEXT STEP</div><h2>Have a question?</h2><p>Contact the clinic to ask about this service and request an appointment. The team will confirm available times.</p><a class="button button--primary" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a><a class="service-detail-phone" href="tel:+254710953377"><span aria-hidden="true">☎</span> Call +254 710 953377</a><div class="service-detail-hours"><strong>Clinic hours</strong><span>Monday–Sunday, 9:00 a.m.–6:00 p.m.</span></div></div>
      </aside>
    </div>
  </section>
  ${related ? `<section class="service-detail-related section-soft"><div class="page-container"><div class="section-heading"><div class="eyebrow"><span></span>${escapeHtml(detail.categoryTitle)}</div><h2>You may also want to explore</h2><p>These are other options in the same service category.</p></div><div class="service-detail-related__grid">${related}</div></div></section>` : ""}
</main>
<footer class="site-footer"><div class="page-container footer-bottom"><span>Rio Dental and Orthodontics Ltd</span></div></footer>
`;
}

const [template, records] = await Promise.all([
  readFile(templatePath, "utf8"),
  readFile(dataPath, "utf8").then((content) => JSON.parse(content)),
]);

if (!Array.isArray(records) || records.length !== expectedCount || new Set(records.map((item) => item.id)).size !== expectedCount) {
  throw new Error(`Expected ${expectedCount} unique service-detail records.`);
}
if (!template.includes('<div id="root"></div>')) throw new Error("Vite HTML shell does not contain the expected React root.");

for (const detail of records) {
  if (!/^[a-z0-9-]+$/.test(detail.slug)) throw new Error(`Unsafe service slug: ${detail.slug}`);
  for (const field of ["title", "categoryTitle", "summary", "whatItIs", "howItWorks", "whatToExpect", "considerations", "sourceTitle", "sourceUrl", "image", "imageSmall", "imageAlt", "imageWidth", "imageHeight"]) {
    if (!detail[field]) throw new Error(`Missing ${field} for ${detail.id}`);
  }
  if (!Number.isInteger(detail.imageWidth) || !Number.isInteger(detail.imageHeight) || detail.imageWidth <= 0 || detail.imageHeight <= 0) throw new Error(`Invalid intrinsic image dimensions for ${detail.id}`);
  const imagePath = path.join(outputRoot, detail.image.replace(/^\//, ""));
  await access(imagePath);
  const base = detail.image.replace("-1280.webp", "");
  for (const width of [384, 640, 768, 1024, 1280]) await access(path.join(outputRoot, `${base.replace(/^\//, "")}-${width}.webp`));

  let html = setTitle(template, titleFor(detail));
  html = setMeta(html, "name", "description", descriptionFor(detail));
  html = setMeta(html, "property", "og:type", "article");
  html = setMeta(html, "property", "og:site_name", "Rio Dental and Orthodontics Ltd");
  html = setMeta(html, "property", "og:title", titleFor(detail));
  html = setMeta(html, "property", "og:description", descriptionFor(detail));
  html = setMeta(html, "name", "twitter:card", "summary");
  html = setMeta(html, "name", "twitter:title", titleFor(detail));
  html = setMeta(html, "name", "twitter:description", descriptionFor(detail));
  html = html.replace('<div id="root"></div>', `<div id="root">${pageBody(detail, records)}</div>`);

  const destination = path.join(outputRoot, "services", detail.slug, "index.html");
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, "utf8");
}

console.log(`Generated ${records.length} static service-detail pages in ${path.join(outputRoot, "services")}.`);
