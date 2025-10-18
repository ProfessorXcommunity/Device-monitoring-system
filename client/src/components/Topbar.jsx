import React, { useState } from "react";

const Topbar = ({ company, device, id }) => {
  const [date, setDate] = useState("");

  return (
    <div className="topbar">
      <input
        type="text"
        value={company || ""}
        placeholder="Filter by company"
        readOnly
      />
      <input
        type="text"
        value={device || ""}
        placeholder="Filter by device name"
        readOnly
      />
      <input type="text" value={id || ""} placeholder="Filter by id" readOnly />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
    </div>
  );
};

export default Topbar;
