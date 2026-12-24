import { Button } from "@fluentui/react-components";
import { DismissRegular, NavigationRegular } from "@fluentui/react-icons";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Call for Papers", to: "/call-for-papers" },
  { label: "Paper Submission", to: "/paper-submission" },
  { label: "Registration", to: "/registration" },
  { label: "Committees", to: "/committees" },
  { label: "Previous Edition", to: "/previous-edition" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink
          aria-label="CIPHER-2028 home"
          className="brand"
          onClick={() => setMenuOpen(false)}
          to="/"
        >
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>
            <strong>CIPHER-2028</strong>
            <small>International Conference · NIT Jalandhar</small>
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
          {navigation.map((item) => (
            <NavLink
              end={item.to === "/"}
              key={item.to}
              onClick={() => setMenuOpen(false)}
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
