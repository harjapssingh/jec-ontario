import { Link } from "react-router-dom";
import { navigation } from "../content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-wrap">
        <div className="footer-brand-block">
          <Link className="brand brand--footer" to="/" aria-label="JEC Ontario home">
            <img className="brand__mark" src="/images/jec-mark-white.png" alt="" width="48" height="48" />
            <span className="brand__name">JEC <em>Ontario</em></span>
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
          <p className="footer-heading">Stay connected</p>
          <p>Explore our events and student-led publication.</p>
          <div className="footer-actions">
            <Link to="/events">Events</Link>
            <Link to="/press">JEC Press</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom page-wrap">
        <span>JEC Ontario</span>
        <a href="#top" className="back-to-top">Back to top</a>
      </div>
    </footer>
  );
}
