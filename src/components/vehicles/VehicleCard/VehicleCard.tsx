import type { Vehicle } from "../../../types/vehicle";
import "./VehicleCard.css";

type Props = {
  vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: Props) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-card__image">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
        />
        <span className="vehicle-card__tag">
          {vehicle.category}
        </span>
      </div>

      <div className="vehicle-card__content">
        <h3 className="vehicle-card__title">
          {vehicle.brand} {vehicle.model}
        </h3>

        <p className="vehicle-card__meta">
          {vehicle.year} ·{" "}
          {vehicle.km.toLocaleString()} km ·{" "}
          {vehicle.transmission}
        </p>

        <div className="vehicle-card__footer">
          <span className="vehicle-card__price">
            ${vehicle.price.toLocaleString()}
          </span>
          <button className="vehicle-card__button">
            Ver detalle
          </button>
        </div>
      </div>
    </article>
  );
}
