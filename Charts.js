import React from "react";

function Charts() {
  return (
    <div className="chart-section">

      <div className="chart-box">

        <h2>Weekly Attendance</h2>

        <div className="chart-placeholder">
          Attendance Chart Here
        </div>

      </div>

      <div className="chart-box">

        <h2>Today's Summary</h2>

        <div className="donut"></div>

        <div className="legend">

          <span>
            <div className="dot present"></div>
            Present
          </span>

          <span>
            <div className="dot late"></div>
            Late
          </span>

          <span>
            <div className="dot absent"></div>
            Absent
          </span>

        </div>

      </div>

    </div>
  );
}

export default Charts;