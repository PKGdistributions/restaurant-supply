import React, { useEffect, useState } from 'react';
import api from './api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get('/products').then(r => setProducts(r.data)).catch(() => setProducts([]));
  }, []);
  return (
    <div className="container mt-4">
      <h2>Products</h2>
      <table className="table">
        <thead><tr><th>Code</th><th>Name</th><th>Qty</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.product_id}><td>{p.product_code}</td><td>{p.name}</td><td>{p.quantity_available}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
