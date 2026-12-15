"use client";

import { useState } from "react";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className={`mobile-nav ${isOpen ? "is-open" : ""}`}>
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="mobile-menu-icon" aria-hidden="true" />
      </button>
      {isOpen && (
        <nav className="mobile-nav-panel" id="mobile-navigation" aria-label="Mobile navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#solutions" onClick={closeMenu}>Solutions</a>
          <a href="#how-we-work" onClick={closeMenu}>How we work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="mobile-nav-cta" href="tel:+919910080091">Talk to our team</a>
        </nav>
      )}
    </div>
  );
}
