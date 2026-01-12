import SkeletonCard from "../VehicleCard/SkeletonCard";
import VehicleCard from "../VehicleCard/VehicleCard";
import type { Vehicle } from "../../../types/vehicle";
import "./VehicleGrid.css";
import { useInView } from "../../../hooks/useInView";
import { useResponsiveLimit } from "../../../hooks/useResponsiveLimit";

type Props = {
  vehicles: Vehicle[] | null;
  showCta: boolean;
};

export default function VehicleGrid({ vehicles, showCta }: Props) {
  const { ref, isVisible } = useInView<HTMLDivElement>();
  const limit = useResponsiveLimit();

  const visibleVehicles = vehicles?.slice(0, limit);

  return (
    <section className="vehicle-grid" id="destacados">
      {/* TITLE */}
      <div
        ref={ref}
        className={`section-title ${isVisible ? "is-visible" : ""}`}
      >
        { showCta && (<>
        
          <span className="section-title__eyebrow">
            Inventario Exclusivo
          </span>
          <h2 className="section-title__heading" >
            Nuestros Destacados
          </h2>        
          <span className="section-title__divider" />
        </>
        )}
      </div>
      

      {/* GRID */}
      <div
        className={`vehicle-grid__list ${
          isVisible ? "is-visible" : ""
        }`}
      >
        {visibleVehicles
          ? visibleVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))
          : Array(limit)
              .fill(0)
              .map((_, idx) => <SkeletonCard key={idx} />)}
      </div>
      {showCta && (
        <div className="vehicle-grid__cta">
          <a href="/vehiculos" className="vehicle-grid__cta-btn">
            Ver catálogo completo →
          </a>
        </div>
      )}
    </section>
  );
}
