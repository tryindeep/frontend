import Link from "next/link";
import React from "react";

export default function Products() {
  const products = [
    {
      id: "1",
      name: "Mobile",
      price: 500,
    },
    {
      id: "2",
      name: "laptop",
      price: 2500,
    },
    {
      id: "3",
      name: "watch",
      price: 4999,
    },
  ];

  
  return (
    <div>
      <h1 className="tex-2xl font-bold mb-4">Products</h1>
      <div className="grid gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded">
            <h2>{p.name}</h2>
            <p>${p.price}</p>
            <Link href={`/products/${p.id}`}>view details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
