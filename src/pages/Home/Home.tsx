import HeroSection from "../../components/hero/HeroSection/HeroSection";
import VehicleGrid from "../../components/vehicles/VehicleGrid/VehicleGrid";
import SellCarCTA from "../../components/cta/SellCarCTA/SellCarCTA";
import VisitUs from "../../components/visit/VisitUs/VisitUs";
import { featuredVehicles } from "./featuredVehicles";
import "./Home.css";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="home-section">
        <VehicleGrid vehicles={featuredVehicles} showCta/>
      </section>

      <section className="home-section home-section--compact">
        <SellCarCTA />
      </section>

      <section className="home-section--compact">
        <VisitUs />
      </section>
    </>
  );
}
