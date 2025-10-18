import React from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const DashboardPage = () => {
  const { state } = useLocation() || {};
  const { company, device, id } = state || {};

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main">
        <Topbar company={company} device={device} id={id} />
        <div className="cards-section">
          <div className="card">Cards</div>
          <div className="card">Cards</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
