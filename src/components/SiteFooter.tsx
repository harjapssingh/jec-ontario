import { Link } from "react-router-dom";
import { navigation } from "../content/site";
import SocialIcon from "./SocialIcon";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-wrap">
        <div className="footer-brand-block">
          <Link className="brand brand--footer" to="/" aria-label="JEC Ontario home">
            <img className="brand__mark" src="/images/jec-mark-white.png" alt="" width="48" height="48" />
            <span className="brand__name">JEC <span className="brand__ontario">Ontario</span></span>
          </Link>
          <p>Equal opportunity through financial literacy.</p>
        </div>
        <div className="footer-nav-block">
          <p className="footer-heading">Explore JEC Ontario</p>
          <nav aria-label="Footer navigation" className="footer-nav">
            {navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
        </div>
        <div className="footer-updates">
          <p className="footer-heading">Follow and read</p>
          <div className="footer-social-group">
            <p>JEC Ontario</p>
            <div className="footer-social-links">
              <a href="https://www.instagram.com/jecmississauga/" target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" />Instagram<span className="visually-hidden"> (opens in a new tab)</span></a>
              <a href="https://www.linkedin.com/company/junior-economics-club-of-mississauga/" target="_blank" rel="noopener noreferrer"><SocialIcon name="linkedin" />LinkedIn<span className="visually-hidden"> (opens in a new tab)</span></a>
            </div>
          </div>
          <div className="footer-social-group">
            <p>JEC Press</p>
            <div className="footer-social-links">
              <a href="https://www.instagram.com/jec_press/" target="_blank" rel="noopener noreferrer"><SocialIcon name="instagram" />Instagram<span className="visually-hidden"> (opens in a new tab)</span></a>
              <a href="https://medium.com/@jecmississauga" target="_blank" rel="noopener noreferrer"><SocialIcon name="medium" />Medium<span className="visually-hidden"> (opens in a new tab)</span></a>
            </div>
          </div>
          <div className="footer-actions">
            <Link className="footer-contact-link" to="/contact">Contact JEC Ontario <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom page-wrap">
        <span>JEC Ontario</span>
        <a href="#top" className="back-to-top" aria-label="Back to top">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </a>
      </div>
    </footer>
  );
}
