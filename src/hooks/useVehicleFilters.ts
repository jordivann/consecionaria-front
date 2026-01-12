import { useSearchParams } from "react-router-dom";

export function useVehicleFilters() {
  const [params, setParams] = useSearchParams();

  const get = (key: string) => params.get(key) || "";

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);

    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setParams(next);
  };

  const clearFilters = () => {
    setParams(new URLSearchParams());
  };

  return {
    filters: {
      brand: get("brand"),
      category: get("category"),
      fuel: get("fuel"),
      yearMin: get("yearMin"),
      priceMax: get("priceMax"),
    },
    setFilter: set,
    clearFilters,
  };
}
