import React from "react";
import "./StatsSection.css";

const StatsSection = () => {
  const data = [
    { value: "46.000.000", width: "15%" },
    { value: "11.500.000", width: "40%" },
    { value: "423.000.000", width: "8%" },
    { value: "23.000.000", width: "12%" },
  ];

  return (
    <div className="stats-container">
      <div className="image-wrapper">
        <img src="satesimg.png" alt="3D Object" />
      </div>

      <div className="stats-content">
        <div className="decorator-arrow">▶</div>
        {data.map((item, index) => (
          <div key={index} className="stat-item">
            <div className="stat-value">{item.value}</div>
            <div className="progress-bg">
              <div className="progress-bar" style={{ width: item.width }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
