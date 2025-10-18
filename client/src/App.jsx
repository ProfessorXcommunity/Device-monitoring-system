import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FilterPage from "./pages/FilterPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FilterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
}

export default App;
