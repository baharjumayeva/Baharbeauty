import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      background: "#ff69b4",
      color: "white",
      fontWeight: "bold"
    }}>
      <h2>Baharbeauty 💄</h2>
      <div>
        <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
        <Link to="/products" style={{ margin: "10px", color: "white" }}>Products</Link>
        <Link to="/cart" style={{ margin: "10px", color: "white" }}>Cart ({cartCount})</Link>
      </div>
    </nav>
  );
}
