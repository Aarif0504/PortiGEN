import { Routes, Route } from "react-router-dom";
import PortfolioForm from "./components/PortfolioForm";
import PortfolioPage from "./components/PortfolioPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioForm />} />
      <Route path="/portfolio/:id" element={<PortfolioPage />} />
    </Routes>
  );
}
