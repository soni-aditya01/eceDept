import { Link } from "react-router-dom";
import { conference } from "../data/conference";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>{conference.acronym}</strong>
          <p>{conference.venue}</p>
        </div>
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
