import React from "react";
import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Products({ setCart }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      padding: "40px"
    }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} setCart={setCart} />
      ))}
    </div>
  );
}