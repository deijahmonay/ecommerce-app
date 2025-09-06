import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import NavBar from './components/NavBar.jsx';

export default function App() {
  const [products] = useState([
    { id: 1, name: 'Ninja Professional Blender', price: 199.99, description: 'Powerful and Versatile for all tasks.' },
    { id: 2, name: 'Samsung QLED Q8F TV', price: 799.0, description: 'Vivid colors for dynamic views.' },
    { id: 3, name: 'LG OLED Smart 4K TV', price: 999.99, description: 'OLED fast refresh—perfect for movies.' },
    { id: 4, name: 'Apple Macbook Air', price: 699.0, description: 'Lightweight powerful for everyday productivity.' },
    { id: 5, name: 'AirPod Pro Headphones', price: 169.0, description: 'Premium sound, advanced ANC, now with noise cancellation.' },
    { id: 6, name: 'HP Pavilion Desktop', price: 640.0, description: 'Strong specs for budget-conscious multitaskers.' },
  ]);

  return (
    <>
      <NavBar />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section className="intro">
                  <h1 className="page-title">Modern Must-Haves</h1>
                  <p className="lead">From tech to lifestyle — shop what matters now.</p>
                </section>

                <ProductList products={products} />
              </>
            }
          />
          <Route path="/product/:id" element={<ProductDetail />} /> 
          <Route path="*" element={<p className="muted">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
