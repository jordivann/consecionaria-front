import "./SellCarCTA.css";

export default function SellCarCTA() {
  return (
    <section className="sell-car">
      <div className="sell-car__container">
        <h2 className="sell-car__title">
          ¿Querés vender tu auto?
        </h2>
        <p className="sell-car__description">
          Compramos tu unidad al mejor precio del mercado. Cotización inmediata.
        </p>
        <button className="sell-car__button">
          Solicitar cotización
        </button>
      </div>
    </section>
  );
}
