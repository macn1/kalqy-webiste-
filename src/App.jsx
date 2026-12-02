import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/layout/Seo";
import { ScrollManager } from "@/components/layout/ScrollManager";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { LeadModal } from "@/components/lead/LeadModal";
import { site } from "@/data/site";
import * as Home from "@/pages/Home";
import * as About from "@/pages/About";
import * as Contact from "@/pages/Contact";
import * as Faq from "@/pages/Faq";
import * as Games from "@/pages/Games";
import * as GameDetail from "@/pages/GameDetail";
import * as Privacy from "@/pages/Privacy";
import * as HowItWorks from "@/pages/HowItWorks";
import * as ForParents from "@/pages/ForParents";
import * as Schools from "@/pages/Schools";
import * as Kit from "@/pages/Kit";
import * as Checkout from "@/pages/Checkout";
import * as OrderConfirmed from "@/pages/OrderConfirmed";
import * as Terms from "@/pages/Terms";
import * as Testimonials from "@/pages/Testimonials";
import * as NotFound from "@/pages/NotFound";

// Structured data limited to facts published on kalqy.in.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "G.K Building, Kochalummoodu-Pandalam Road, Vettiyar",
    addressLocality: "Alappuzha",
    addressRegion: "Kerala",
    postalCode: "690558",
    addressCountry: "IN",
  },
  sameAs: Object.values(site.social),
};

/** Sets the page's <head> tags and re-mounts on every navigation, replaying the CSS page-enter animation. */
function Page({ mod }) {
  const params = useParams();
  const { pathname } = useLocation();
  const meta = typeof mod.metadata === "function" ? mod.metadata(params) : mod.metadata;
  const Component = mod.default;
  return (
    <div className="page" key={pathname}>
      <Seo meta={meta} />
      <Component />
    </div>
  );
}

/** The old /product URL (still linked from the home page) now lives at /how-it-works; keep the #hash so anchors survive. */
function ProductRedirect() {
  const { hash } = useLocation();
  return <Navigate to={`/how-it-works${hash}`} replace />;
}

const routes = [
  ["/", Home],
  ["/about", About],
  ["/contact", Contact],
  ["/faq", Faq],
  ["/games", Games],
  ["/games/:slug", GameDetail],
  ["/privacy", Privacy],
  ["/how-it-works", HowItWorks],
  ["/for-parents", ForParents],
  ["/schools", Schools],
  ["/kit", Kit],
  ["/checkout", Checkout],
  ["/order-confirmed", OrderConfirmed],
  ["/terms", Terms],
  ["/testimonials", Testimonials],
  ["*", NotFound],
];

export default function App() {
  // The checkout page has its own minimal header, so the site header and footer are hidden there.
  const { pathname } = useLocation();
  const bare = pathname.startsWith("/checkout");
  // The lead pop-up must never interrupt paying or the confirmation that follows.
  const noLead = bare || pathname.startsWith("/order-confirmed");
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <MotionRoot />
      <ScrollManager />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      {bare ? null : <Header />}
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        <Routes>
          {routes.map(([path, mod]) => (
            <Route key={path} path={path} element={<Page mod={mod} />} />
          ))}
          <Route path="/product" element={<ProductRedirect />} />
        </Routes>
      </main>
      {bare ? null : <Footer />}
      {noLead ? null : <LeadModal />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
    </>
  );
}
