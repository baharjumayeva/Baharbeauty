import React from "react";

export default function ProductCard({ product, setCart }) {
  return (
    <div style={{
      background: "white",
      padding: "15px",
      borderRadius: "15px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      transition: "0.3s"
    }}>
      <img src={product.image} alt="" style={{ width: "100%", borderRadius: "10px" }} />
      <h3>{product.name}</h3>
      <p style={{ fontWeight: "bold" }}>${product.price}</p>
      <button onClick={() => setCart((c) => [...c, product])}
        style={{
          background: "hotpink",
          color: "white",
          border: "none",
          padding: "10px",
          width: "100%",
          cursor: "pointer"
        }}>
        Add to Cart
      </button>
    </div>
  );
}
