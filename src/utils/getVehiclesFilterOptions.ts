import type { Vehicle } from "../types/vehicle";

export function getVehicleFilterOptions(vehicles: Vehicle[]) {
  const brands = new Set<string>();
  const categories = new Set<string>();
  const fuels = new Set<string>();

  vehicles.forEach((v) => {
    brands.add(v.brand);
    categories.add(v.category);
    fuels.add(v.fuel);
  });

  return {
    brands: Array.from(brands).sort(),
    categories: Array.from(categories).sort(),
    fuels: Array.from(fuels).sort(),
  };
}
