import { Button } from "@fluentui/react-components";
import { DismissRegular, NavigationRegular } from "@fluentui/react-icons";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const navigationBeforeCommittee = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
];

const navigationAfterCommittee = [
  { label: "Call for Papers", to: "/call-for-papers" },
  { label: "Paper Submission", to: "/paper-submission" },
  { label: "Registration", to: "/registration" },
  { label: "Previous Edition", to: "/previous-edition" },
  { label: "Contact", to: "/contact" },
];

const committeeLinks = [
  { label: "Advisory Committee", to: "/committees/advisory" },
  { label: "Organizing Committee", to: "/committees/organizing" },
  { label: "Technical Program Committee", to: "/committees/technical" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [committeeOpen, setCommitteeOpen] = useState(false);

  const closeMenus = () => {
    setMenuOpen(false);
    setCommitteeOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink
          aria-label="CIPHER-2028 home"
          className="brand"
          onClick={closeMenus}
          to="/"
        >
          <span className="brand-mark" aria-hidden="true">CIPHER <span>2028</span></span>
          <span>
            <strong>2nd International Conference</strong>
            <small>NIT Jalandhar</small>
          </span>
        </NavLink>

        <Button
          appearance="secondary"
          className="menu-toggle"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <DismissRegular aria-hidden="true" />
          ) : (
            <NavigationRegular aria-hidden="true" />
          )}
        </Button>

        <nav
          aria-label="Primary navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navigationBeforeCommittee.map((item) => (
            <NavLink
              end={item.to === "/"}
              key={item.to}
              onClick={closeMenus}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
          <div className={`committee-menu${committeeOpen ? " is-open" : ""}`}>
            <button
              aria-controls="committee-links"
              aria-expanded={committeeOpen}
              className="committee-trigger"
              onClick={() => setCommitteeOpen((open) => !open)}
              type="button"
            >
              Committee <span aria-hidden="true">▾</span>
            </button>
            <div className="committee-dropdown" hidden={!committeeOpen} id="committee-links">
              {committeeLinks.map((item) => (
                <NavLink key={item.to} onClick={closeMenus} to={item.to}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          {navigationAfterCommittee.map((item) => (
            <NavLink
              key={item.to}
              onClick={closeMenus}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
