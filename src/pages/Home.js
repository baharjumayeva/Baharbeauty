import React from "react";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1 style={{ fontSize: "50px" }}>Glow Like Never Before ✨</h1>
      <p>Premium cosmetics for your beauty</p>
      <button style={{
        padding: "15px 30px",
        background: "hotpink",
        color: "white",
        border: "none",
        marginTop: "20px",
        cursor: "pointer"
      }}>
        Shop Now
      </button>
    </div>
  );
}