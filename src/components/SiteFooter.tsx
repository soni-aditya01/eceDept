import { Link } from "react-router-dom";
import { conference, contacts } from "../data/conference";

export function SiteFooter() {
  const firstContact = contacts[0];
  const secondContact = contacts[1];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-column">
          <h2>Address</h2>
          <address>
            Dr. B. R. Ambedkar National Institute of Technology Jalandhar
            <br />
            G.T. Road, Amritsar By-Pass
            <br />
            Jalandhar, Punjab - 144008
            <br />
            India
          </address>
        </div>
        <div className="footer-column">
          <h2>Email us at</h2>
          <a href={`mailto:${firstContact.email}`}>{firstContact.email}</a>
          <a href={`mailto:${secondContact.email}`}>{secondContact.email}</a>
        </div>
        <div className="footer-column">
          <h2>Call us at</h2>
          <a href={`tel:+91${firstContact.phone}`}>Mobile: (+91) {firstContact.phone}</a>
          <a href={`tel:+91${secondContact.phone}`}>Mobile: (+91) {secondContact.phone}</a>
        </div>
        <div className="footer-column">
          <h2>Quick Links</h2>
          <nav aria-label="Footer navigation">
            <div>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/call-for-papers">Call for Papers</Link>
            </div>
            <div>
              <Link to="/paper-submission">Submission</Link>
              <Link to="/committees">Committee</Link>
              <Link to="/contact">Contacts</Link>
            </div>
          </nav>
        </div>
      </div>
      <p className="footer-copyright">
        © {conference.acronym} {new Date().getFullYear()} · {conference.venue}
      </p>
      <p className="footer-cmt-note">
        The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
        This service was provided for free by Microsoft and they bore all expenses, including costs for
        Azure cloud services as well as for software development and support.
      </p>
    </footer>
  );
}
