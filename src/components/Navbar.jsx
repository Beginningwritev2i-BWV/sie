
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, LogIn } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">

      {/* TOP BAR */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>SHIVAURA INFINITY E-COMMERCE PVT LTD</span>
          <span>Building Ideas. Creating Opportunities.</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="navbar container">

        {/* BRAND LOGO */}
        <NavLink
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo.png"
            alt="Shivaura Infinity Logo"
            className="brand-logo"
          />

          <span className="brand-text">
            SHIVAURA <strong>INFINITY</strong>
            <small>E-COMMERCE PVT LTD</small>
          </span>
        </NavLink>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        {/* NAVIGATION LINKS */}
        <div className={`nav-links ${open ? "active" : ""}`}>

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          {/* LOGIN BUTTON */}
          <NavLink
            to="/login"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            <LogIn size={17} />
            Login
          </NavLink>

        </div>

      </nav>
    </header>
  );
}
