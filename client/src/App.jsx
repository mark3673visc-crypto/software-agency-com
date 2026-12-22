import { useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Industries from "./pages/Industries.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import About from "./pages/About.jsx";
import Insights from "./pages/Insights.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";
import { SITE } from "./config.js";

const TITLES = {
  "/": `${SITE.brand} — Transform Ideas Into Intelligent Business Solutions`,
  "/services": "Services", "/industries": "Industries", "/how-it-works": "How It Works",
  "/about": "About Us", "/insights": "Insights", "/contact": "Contact", "/admin": "Admin",
};

// Scroll to the top (or to #section) and set the tab title whenever the page changes.
function useRouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const t = TITLES[pathname];
    document.title = pathname === "/" ? t : `${t || "Page not found"} — ${SITE.brand}`;
    if (hash) {
      // wait a moment so content loaded from the API is on the page
      const id = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 250);
      return () => clearTimeout(id);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "70vh" }}>
      <div className="bg-glow" /><div className="bg-grid" />
      <div className="container" style={{ position: "relative" }}>
        <p className="eyebrow">404</p>
        <h1>This page doesn't <em>exist.</em></h1>
        <p className="lead">The link may be broken or the page may have moved.</p>
        <div className="hero-actions"><Link className="btn btn-primary" to="/">Back to home</Link></div>
      </div>
    </section>
  );
}

export default function App() {
  useRouteEffects();
  return (
    <>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
