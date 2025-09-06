import React from 'react';
import ProductItem from './ProductItem.jsx';

export default function ProductList({ products = [] }) {
  if (!products.length) {
    return <p className="muted text-center">No products yet.</p>;
  }

  return (
    <section className="product-grid" aria-label="Product List">
      {products.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </section>
  );
}
