import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3>DASHBOARD</h3>
      <NavLink to="#">Database</NavLink>
      <NavLink to="#">Slow queries</NavLink>
    </div>
  );
};

export default Sidebar;
