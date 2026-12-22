import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon, { Logo } from "./Icon.jsx";
import { NAV, SITE } from "../config.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]); // close the mobile menu after navigating

  const links = NAV.map(n => (
    <NavLink key={n.to} to={n.to} end={n.to === "/"}>{n.label}</NavLink>
  ));

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="container">
        <Link className="logo" to="/" aria-label={`${SITE.brand} home`}>
          <Logo /><span>{SITE.brand}</span>
        </Link>
        <nav className="main-nav" aria-label="Main">{links}</nav>
        <div className="header-actions">
          <Link className="btn btn-primary" to="/contact">Book a Free Consultation <Icon name="arrow" /></Link>
          <button
            className="menu-toggle" type="button"
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            onClick={() => setOpen(o => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile">
        {links}
        <Link className="btn btn-primary" to="/contact">Book a Free Consultation <Icon name="arrow" /></Link>
      </nav>
    </header>
  );
}
