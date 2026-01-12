import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <span className="footer__logo">🚗 AutoAlem</span>
          <p className="footer__description">
            Calidad, confianza y financiación a tu medida.
          </p>
        </div>

        <div className="footer__copy">
          © {new Date().getFullYear()} AutoAlem. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
