import "./QuickSearch.css";

export default function QuickSearch() {
  return (
    <div className="quick-search">
      <h2 className="quick-search__title">Buscar Vehículos</h2>
      <form className="quick-search__form">
        <div className="quick-search__input">
          <label htmlFor="marca">Marca</label>
          <select id="marca" name="marca">
            <option value="todas">Todas</option>
            <option value="toyota">Toyota</option>
            <option value="ford">Ford</option>
            <option value="chevrolet">Chevrolet</option>
          </select>
        </div>
        <div className="quick-search__input">
          <label htmlFor="year">Año Mínimo</label>
          <input type="number" id="year" name="year" min="2010" defaultValue="2015" />
        </div>
        <div className="quick-search__input">
          <label htmlFor="price">Precio Máximo</label>
          <input type="number" id="price" name="price" defaultValue="5000000" />
        </div>
        <button type="submit" className="quick-search__button">
          Buscar Vehículos
        </button>
      </form>
    </div>
  );
}
