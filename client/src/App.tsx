import { lazy, Suspense, useEffect, useState, useTransition } from "react";
import { Redirect, Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { RouteTransitionContext } from "./components/RouteTransitionContext";
import Home from "./pages/Home";

const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function DelayedRouteSkeleton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="route-loading" aria-busy="true">
      <span className="route-loading__announcement" role="status" aria-live="polite">
        Loading page
      </span>
      {visible && (
        <div className="route-skeleton" aria-hidden="true">
          <div className="route-skeleton__header">
            <span className="route-skeleton__shape route-skeleton__brand" />
            <div className="route-skeleton__nav">
              <span className="route-skeleton__shape" />
              <span className="route-skeleton__shape" />
              <span className="route-skeleton__shape" />
              <span className="route-skeleton__shape" />
            </div>
            <span className="route-skeleton__shape route-skeleton__action" />
          </div>
          <div className="route-skeleton__content">
            <div className="route-skeleton__hero">
              <div className="route-skeleton__copy">
                <span className="route-skeleton__shape route-skeleton__eyebrow" />
                <span className="route-skeleton__shape route-skeleton__title" />
                <span className="route-skeleton__shape route-skeleton__title route-skeleton__title--short" />
                <span className="route-skeleton__shape route-skeleton__text" />
                <span className="route-skeleton__shape route-skeleton__text route-skeleton__text--short" />
                <span className="route-skeleton__shape route-skeleton__button" />
              </div>
              <span className="route-skeleton__shape route-skeleton__image" />
            </div>
            <div className="route-skeleton__cards">
              {[0, 1, 2].map((card) => (
                <div className="route-skeleton__card" key={card}>
                  <span className="route-skeleton__shape route-skeleton__card-title" />
                  <span className="route-skeleton__shape route-skeleton__text" />
                  <span className="route-skeleton__shape route-skeleton__text route-skeleton__text--short" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Router() {
  const [location] = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [isPending, startTransition] = useTransition();
  const routePending = isPending || displayLocation !== location;

  useEffect(() => {
    if (location !== displayLocation) {
      startTransition(() => setDisplayLocation(location));
    }
  }, [location, displayLocation]);

  return (
    <RouteTransitionContext.Provider value={{ displayLocation, isPending: routePending }}>
      <div
        className={`route-transition${routePending ? " route-transition--pending" : ""}`}
        aria-busy={routePending}
      >
        <Suspense fallback={<DelayedRouteSkeleton />}>
          <div className="route-transition__page" key={displayLocation}>
            <Switch location={displayLocation}>
              <Route path="/" component={Home} />
              <Route path="/services/:serviceSlug" component={ServiceDetail} />
              <Route path="/services" component={Services} />
              <Route path="/orthodontics" component={() => <Redirect to="/services#orthodontics" />} />
              <Route path="/about" component={About} />
              <Route path="/contact" component={Contact} />
              <Route path="/404" component={NotFound} />
              <Route component={NotFound} />
            </Switch>
          </div>
        </Suspense>
      </div>
    </RouteTransitionContext.Provider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router />
    </ErrorBoundary>
  );
}

export default App;
