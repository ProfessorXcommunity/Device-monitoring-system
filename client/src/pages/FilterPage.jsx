import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const FilterPage = () => {
  const [company, setCompany] = useState("");
  const [device, setDevice] = useState("");
  const [id, setId] = useState("");
  const [companies, setCompanies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch company names from backend later
    // Example placeholder:
    setCompanies(["Cisco", "Dell", "HP"]);
  }, []);

  const isSubmitEnabled = (company && device) || id;

  const handleSubmit = () => {
    navigate("/dashboard", { state: { company, device, id } });
  };

  return (
    <div className="filter-page">
      <h2>DASHBOARD</h2>

      <div className="filter-container">
        <div className="filter-section">
          <label>Filter by company</label>
          <select value={company} onChange={(e) => setCompany(e.target.value)}>
            <option value="">Select company</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label>Filter by device name</label>
          <input
            type="text"
            value={device}
            onChange={(e) => setDevice(e.target.value)}
            placeholder="Enter device name"
          />

          <label>Filter by id</label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Enter ID"
          />
        </div>
      </div>

      <button
        disabled={!isSubmitEnabled}
        onClick={handleSubmit}
        className={isSubmitEnabled ? "active-btn" : "disabled-btn"}
      >
        Submit
      </button>
    </div>
  );
};

export default FilterPage;
