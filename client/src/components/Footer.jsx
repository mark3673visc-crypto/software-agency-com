import { Link } from "react-router-dom";
import { Logo } from "./Icon.jsx";
import Icon from "./Icon.jsx";
import NewsletterForm from "./NewsletterForm.jsx";
import { NAV, SITE } from "../config.js";
import { useApi } from "../api.js";

export default function Footer() {
  const { data: services } = useApi("/services");

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="logo" to="/"><Logo /><span>{SITE.brand}</span></Link>
            <p>{SITE.tagline}<br /><span className="serif">{SITE.slogan}</span></p>
            <div style={{ marginTop: "1.75rem" }}><NewsletterForm /></div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>{NAV.map(n => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services?.map(s => <li key={s.slug}><Link to={`/services#${s.slug}`}>{s.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Icon name="phone" /><span>{SITE.phone}</span></li>
              <li><Icon name="pin" /><span>{SITE.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</span>
          <span>Privacy &amp; Cookies · <Link to="/admin">Team sign-in</Link></span>
        </div>
      </div>
    </footer>
  );
}
