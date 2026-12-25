import { Link } from "react-router-dom";
import { conference } from "../data/conference";
import cipherLogo from "../assets/images/cipher-logo.png";
import nitjLogo from "../assets/images/nitj-logo.png";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img alt="CIPHER-2028" className="footer-cipher-logo" src={cipherLogo} />
          <strong>{conference.acronym}</strong>
          <p>{conference.venue}</p>
        </div>
        <img alt="NIT Jalandhar" className="footer-nitj-logo" src={nitjLogo} />
        <nav aria-label="Footer navigation">
          <Link to="/call-for-papers">Call for Papers</Link>
          <Link to="/paper-submission">Paper Submission</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <small>Conference details shown as proposed remain subject to confirmation.</small>
      </div>
    </footer>
  );
}
