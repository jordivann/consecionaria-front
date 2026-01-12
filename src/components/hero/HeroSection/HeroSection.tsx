import "./HeroSection.css";
import QuickSearch from "../QuickSearch/QuickSearch";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__bg" />

      <div className="hero__overlay">
        <div className="hero__inner">
          <div className="hero__content">
            <span className="hero__badge">Concesionaria Premium</span>

            <h1 className="hero__title">
              Encontrá tu auto <br />
              <span className="hero__highlight">Ideal Hoy</span>
            </h1>

            <p className="hero__description">
              Hasta un 100% del valor de la unidad financiado.  
              Los mejores usados seleccionados y 0km del mercado están en AutoAlem.
            </p>

            <button className="hero__cta">
              <a href="#destacados">
                Ver Destacados
              </a>
            </button>
          </div>

          <QuickSearch />
        </div>
      </div>
    </section>
  );
}
