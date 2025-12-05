import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "200px", background: "#f0f0f0", padding: "20px" }}>
      <h2>Navigation</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/menu">Menu Management</Link>
        </li>
        <li>
          <Link to="/tables">Table Management</Link>
        </li>
        <li>
          <Link to="/servers">Server Management</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
