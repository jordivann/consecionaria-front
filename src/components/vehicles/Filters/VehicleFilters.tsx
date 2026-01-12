import "./VehicleFilters.css";
import { useVehicleFilters } from "../../../hooks/useVehicleFilters";


type Props = {
  options: {
    brands: string[];
    categories: string[];
    fuels: string[];
  };
};

export default function VehicleFilters({ options }: Props) {
  const { filters, setFilter, clearFilters } = useVehicleFilters();

  const hasActiveFilters =
    filters.brand ||
    filters.category ||
    filters.fuel ||
    filters.yearMin ||
    filters.priceMax;
  return (
    <aside className="vehicle-filters">
      <div className="vehicle-filters__header">
        <h3 className="vehicle-filters__title">Filtrar</h3>

        {hasActiveFilters && (
          <button
            className="vehicle-filters__clear"
            onClick={clearFilters}
          >
            Limpiar
          </button>
        )}
      </div>

      {/* MARCA */}
      <div className="vehicle-filters__group">
        <label>Marca</label>
        <select
          value={filters.brand}
          onChange={(e) => setFilter("brand", e.target.value)}
        >
          <option value="">Todas</option>
          {options.brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* CATEGORÍA */}
      <div className="vehicle-filters__group">
        <label>Categoría</label>
        <select
          value={filters.category}
          onChange={(e) => setFilter("category", e.target.value)}
        >
          <option value="">Todas</option>
          {options.categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* COMBUSTIBLE */}
      <div className="vehicle-filters__group">
        <label>Combustible</label>
        <select
          value={filters.fuel}
          onChange={(e) => setFilter("fuel", e.target.value)}
        >
          <option value="">Todos</option>
          {options.fuels.map((fuel) => (
            <option key={fuel} value={fuel}>
              {fuel}
            </option>
          ))}
        </select>
      </div>

      {/* AÑO */}
      <div className="vehicle-filters__group">
        <label>Año mínimo</label>
        <input
          type="number"
          value={filters.yearMin}
          onChange={(e) => setFilter("yearMin", e.target.value)}
          placeholder="Ej: 2018"
        />
      </div>

      {/* PRECIO */}
      <div className="vehicle-filters__group">
        <label>Precio máximo</label>
        <input
          type="number"
          value={filters.priceMax}
          onChange={(e) => setFilter("priceMax", e.target.value)}
          placeholder="Ej: 30000000"
        />
      </div>
    </aside>
  );
}
