import React from "react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <h2>Smart Workflow</h2>
      </div>

      <div className="time-box">
        <p>Current Time</p>
        <h3>08:01:25 AM</h3>
        <p>Thursday, 18 June 2026</p>
      </div>

      <div className="menu">

        <ul>

          <li className="active">
            <i className="fa-solid fa-house"></i> Dashboard
          </li>

          <li>
            <i className="fa-regular fa-clock"></i> Attendance
          </li>

          <li>
            <i className="fa-solid fa-camera"></i> Screen Monitor
          </li>

          <li>
            <i className="fa-solid fa-chart-column"></i> Productivity
          </li>

          <li>
            <i className="fa-solid fa-indian-rupee-sign"></i> Payroll
          </li>

          <li>
            <i className="fa-solid fa-users"></i> Employees
          </li>

          <li>
            <i className="fa-regular fa-bell"></i> Notifications
          </li>

          <li>
            <i className="fa-solid fa-gear"></i> Settings
          </li>

          <li>
            <i className="fa-regular fa-circle-user"></i> Profile
          </li>

        </ul>

      </div>

    </aside>
  );
}

export default Sidebar;