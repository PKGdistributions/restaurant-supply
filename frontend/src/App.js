import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProductList from './ProductList';
import ProductForm from './ProductForm';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <div>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container"><span className="navbar-brand">RestaurantSupply Co.</span></div>
      </nav>
      <ProductForm onCreated={() => setRefreshKey(k => k + 1)} />
      <ProductList key={refreshKey} />
    </div>
  );
}

export default App;
