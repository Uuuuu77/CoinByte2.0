/**
 * Navbar.jsx
 *
 * Navigation bar component with links to different sections of the application,
 * including Home, Dashboard, Exchange, Wallet, Social, and Support. Also includes
 * authentication links for Signup and Login, and a DarkModeToggle component.
 * Below 768 px the links collapse into a menu button.
 */

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import "./Navbar.css";

const navigationItems = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/trade", label: "Trade" },
  { to: "/wallet", label: "Wallet" },
  { to: "/social", label: "Social" },
  { to: "/support", label: "Support" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen);

  return (
    <nav className={`navbar${isMenuOpen ? " is-open" : ""}`} aria-label="Main">
      <div className="navbar-logo">
        <Link to="/">CoinByte</Link>
      </div>
      <button
        type="button"
        className="navbar-toggle"
        aria-expanded={isMenuOpen}
        aria-controls="navbar-menu"
        onClick={toggleMenu}
      >
        {isMenuOpen ? "Close" : "Menu"}
      </button>
      <div id="navbar-menu" className="navbar-menu">
        <ul className="navbar-links">
          {navigationItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="navbar-auth-links">
          <Link to="/auth/signup">Signup</Link>
          <Link to="/auth/login">Login</Link>
          <DarkModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
