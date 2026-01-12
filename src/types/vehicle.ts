export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  fuel: "Nafta" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Auto" | "CVT";
  price: number;
  image: string;
  category: "SUV" | "Truck" | "Sedan";

  /* flags de oportunidad */
  isFinanced?: boolean;
  isHotDeal?: boolean;
  isHighDemand?: boolean;
}
