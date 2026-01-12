import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout/MainLayout";
import Home from "./pages/Home/Home";
import VehiclesPage from "./pages/Vehicles/VehiclesPage";

function App() {
  return (
    <MainLayout>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehiculos" element={<VehiclesPage />} />
      </Routes>
    </BrowserRouter>
    </MainLayout>
  );
}

export default App;

