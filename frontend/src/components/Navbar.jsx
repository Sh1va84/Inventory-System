import React from "react";
import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme }) {
  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          <span className="brand-mark">IS</span>
          <div>
            <strong>Inventory</strong>
            <small>Order Manager</small>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/orders">Orders</NavLink>
        </nav>
      </div>

      <div className="sidebar-footer">
        <button className="theme-toggle" type="button" onClick={onToggleTheme}>
          <span>{theme === "dark" ? "Bright" : "Dark"} Mode</span>
          <strong>{theme === "dark" ? "☀" : "●"}</strong>
        </button>
        <div className="sidebar-note">
          <span>PostgreSQL</span>
          <strong>Stock tracked live</strong>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
