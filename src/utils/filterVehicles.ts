import type { Vehicle } from "../types/vehicle";

type Filters = {
  brand?: string;
  category?: string;
  fuel?: string;
  yearMin?: string;
  priceMax?: string;
};

export function filterVehicles(
  vehicles: Vehicle[],
  filters: Filters
) {
  return vehicles.filter((v) => {
    if (filters.brand && v.brand !== filters.brand) return false;
    if (filters.category && v.category !== filters.category) return false;
    if (filters.fuel && v.fuel !== filters.fuel) return false;
    if (filters.yearMin && v.year < Number(filters.yearMin)) return false;
    if (filters.priceMax && v.price > Number(filters.priceMax)) return false;
    return true;
  });
}
