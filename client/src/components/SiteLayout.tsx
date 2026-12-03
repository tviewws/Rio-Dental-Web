import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { clinic, whatsappUrl } from "@/data/site";
import { useRouteTransitionState } from "./RouteTransitionContext";

type WhatsAppButtonProps = {
  service?: string;
  children?: ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
};

export function WhatsAppButton({
  service,
  children = "Request an appointment",
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      className={`button button--${variant} ${className}`.trim()}
      href={whatsappUrl(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children} on WhatsApp`}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

const navigation = [
  ["Home", "/"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [location] = useLocation();
  const { displayLocation, isPending } = useRouteTransitionState();

  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const shouldShow = window.scrollY > 180;
        setShowScrollTop((current) => current === shouldShow ? current : shouldShow);
        frame = 0;
      });
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    if (isPending || displayLocation !== location) return;
    const frame = window.requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      const sectionId = window.location.hash.slice(1);
      const section = sectionId ? document.getElementById(sectionId) : null;
      if (section) {
        section.scrollIntoView({ behavior, block: "start" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location, displayLocation, isPending]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="page-container site-header__inner">
          <Link className="brand brand--header" href="/" aria-label="Rio Dental and Orthodontics home">
            <img
              className="brand-logo"
              src="/images/rio-dental-logo-138.webp"
              srcSet="/images/rio-dental-logo-138.webp 1x, /images/rio-dental-logo-276.webp 2x, /images/rio-dental-logo-414.webp 3x"
              alt="Rio Dental and Orthodontics"
              width={138}
              height={73}
            />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            id="primary-navigation"
            className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>
            ))}
            <WhatsAppButton className="nav-booking" variant="primary">WhatsApp us</WhatsAppButton>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="page-container footer-main">
          <div className="footer-brand-block">
            <Link className="brand brand--footer" href="/" aria-label="Rio Dental home">
              <span className="brand-mark" aria-hidden="true"><span>r</span><i /></span>
              <span className="brand-copy"><strong>RIO DENTAL</strong><small>AND ORTHODONTICS</small></span>
            </Link>
            <p>Dental consultations, children’s dentistry, orthodontics and more in Nairobi.</p>
            <WhatsAppButton variant="light">Request an appointment</WhatsAppButton>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link href="/services">All services</Link>
            <Link href="/services#orthodontics">Orthodontics services</Link>
            <Link href="/about">About the clinic</Link>
            <Link href="/contact">Contact & visit</Link>
          </div>
          <div className="footer-column footer-contact">
            <h2>Visit or contact</h2>
            <p><MapPin size={16} aria-hidden="true" /> {clinic.address}</p>
            <p>{clinic.hours}</p>
            <a href={`tel:${clinic.phone}`}><Phone size={16} aria-hidden="true" /> {clinic.phoneDisplay}</a>
            <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
          </div>
        </div>
        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} Rio Dental and Orthodontics Ltd</span>
          <span>Representative stock photography; not photographs of Rio Dental’s clinic or team.</span>
        </div>
      </footer>

      <div className="mobile-cta" aria-label="Quick contact">
        <a href={`tel:${clinic.phone}`} className="mobile-cta__call"><Phone size={17} aria-hidden="true" /> Call</a>
        <WhatsAppButton>Request an appointment</WhatsAppButton>
      </div>

      <a
        className="whatsapp-fab"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start a quick appointment enquiry on WhatsApp"
        title="Quick appointment enquiry on WhatsApp"
      >
        <span className="whatsapp-fab__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.768.967-.941 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.917-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.073c.149.198 2.096 3.2 5.077 4.487.709.306 1.263.49 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.84 9.84 0 0 1-1.51-5.263c.002-5.45 4.437-9.884 9.886-9.884 2.64 0 5.122 1.03 6.987 2.897a9.825 9.825 0 0 1 2.893 6.99c-.002 5.45-4.438 9.883-9.883 9.883m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .161 5.334.159 11.89c0 2.096.547 4.143 1.588 5.946L.046 24l6.292-1.652a11.882 11.882 0 0 0 5.706 1.455h.005c6.553 0 11.887-5.334 11.89-11.889a11.82 11.82 0 0 0-3.474-8.427" />
          </svg>
        </span>
        <span className="whatsapp-fab__label">
          <small>QUICK APPOINTMENT</small>
          <strong>WhatsApp us</strong>
        </span>
      </a>

      {showScrollTop && (
        <button
          className="scroll-top"
          type="button"
          aria-label="Scroll to the top of the page"
          onClick={() => window.scrollTo({
            top: 0,
            left: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          })}
        >
          <ArrowUp size={19} strokeWidth={1.8} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
