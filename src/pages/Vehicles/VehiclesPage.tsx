import "./VehiclesPage.css";
import { useState } from "react";
import { featuredVehicles } from "../Home/featuredVehicles";
import VehicleFilters from "../../components/vehicles/Filters/VehicleFilters";
import VehiclesGrid from "../../components/vehicles/VehicleGrid/VehicleGrid";
import { useVehicleFilters } from "../../hooks/useVehicleFilters";
import { filterVehicles } from "../../utils/filterVehicles";
import { getVehicleFilterOptions } from "../../utils/getVehiclesFilterOptions";
import { useInView } from "../../hooks/useInView";

export default function VehiclesPage() {
  const { filters } = useVehicleFilters();
  const { ref, isVisible } = useInView<HTMLDivElement>();
  
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredVehicles = filterVehicles(featuredVehicles, filters);

const filterOptions = getVehicleFilterOptions(featuredVehicles);
  return (
    <main className="vehicles-page">

      <header className="vehicles-page__header">
        <div className="vehicles-page__header-row">
          <div ref={ref}
            className={`section-title ${isVisible ? "is-visible" : ""}`}>
            <span className="section-title__eyebrow">
              Inventario Exclusivo
            </span>
            <h2 className="section-title__heading" >
              Nuestro Catálogo
            </h2>        
            <span className="section-title__divider" />
          </div>
        </div>
          <button
                className={`filters-toggle ${filtersOpen ? "active" : ""}`}
                onClick={() => setFiltersOpen(!filtersOpen)}
            >
                <span>Filtros</span>
                <span className="filters-toggle__icon">
                  {filtersOpen ? "✕" : "☰"}
                </span>
          </button>
      </header>

      {/* BOTÓN FILTROS (elegante, no rústico) */}
      

      <section
        className={`vehicles-page__content ${
          filtersOpen ? "with-filters" : ""
        }`}
      >
        {filtersOpen && <VehicleFilters options={filterOptions} />}

        <VehiclesGrid vehicles={filteredVehicles} showCta={false} />
      </section>
    </main>
  );
}
