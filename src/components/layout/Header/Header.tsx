import { useState } from "react";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <a href="/">
            <span className="header__logo-icon">🚗</span>
            <span className="header__logo-text">AutoAlem</span>
          </a>
        </div>

        {/* Desktop nav */}
        <nav className="header__nav">
          <a href="/vehiculos" className="header__link">Vehículos</a>
          <a href="#" className="header__link">Vendé tu Auto</a>
          <a href="#" className="header__link">Financiación</a>
          <a href="#" className="header__link">Contacto</a>
        </nav>

        <div className="header__cta">
          <a href="tel:+5493516313195" className="header__phone">
            +54 9 351 631-3195
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`header__toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`header__mobile ${open ? "is-open" : ""}`}>
        <nav className="header__mobile-nav">
          <a href="#">Vehículos</a>
          <a href="#">Vendé tu Auto</a>
          <a href="#">Financiación</a>
          <a href="#">Contacto</a>

          <a
            href="tel:+5493516313195"
            className="header__mobile-phone"
          >
            +54 9 351 631-3195
          </a>
        </nav>
      </div>
    </header>
  );
}
