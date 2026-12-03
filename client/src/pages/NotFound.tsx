import { ArrowLeft, CircleAlert } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import SiteLayout from "@/components/SiteLayout";

const NOT_FOUND_PATH = "/404";

export default function NotFound() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }
    return () => robots.remove();
  }, []);

  return (
    <SiteLayout>
      <section className="not-found page-container">
        <span className="not-found__icon"><CircleAlert size={28} /></span>
        <div className="eyebrow"><span />RIO DENTAL</div>
        <h1>We can’t find that page.</h1>
        <p>The link may have changed. Head back to the home page to explore the clinic’s services and contact details.</p>
        <button className="button button--primary" type="button" onClick={() => setLocation("/")}><ArrowLeft size={16} /> Back to home</button>
      </section>
    </SiteLayout>
  );
}
