import React, { useState } from 'react';
import api from './api';

export default function ProductForm({ onCreated }) {
  const [data, setData] = useState({ product_code: '', name: '', description: '', quantity_available: 0 });
  const submit = async e => {
    e.preventDefault();
    await api.post('/products', data);
    setData({ product_code: '', name: '', description: '', quantity_available: 0 });
    onCreated();
  };
  return (
    <div className="container mt-4">
      <h2>Add Product</h2>
      <form onSubmit={submit}>
        <div className="mb-2">
          <input className="form-control" placeholder="Code" value={data.product_code} onChange={e => setData({...data, product_code: e.target.value})} required />
        </div>
        <div className="mb-2">
          <input className="form-control" placeholder="Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} required />
        </div>
        <div className="mb-2">
          <input className="form-control" placeholder="Description" value={data.description} onChange={e => setData({...data, description: e.target.value})} />
        </div>
        <div className="mb-2">
          <input className="form-control" type="number" placeholder="Quantity" value={data.quantity_available} onChange={e => setData({...data, quantity_available: parseInt(e.target.value || 0)})} />
        </div>
        <button className="btn btn-primary" type="submit">Add</button>
      </form>
    </div>
  );
}
