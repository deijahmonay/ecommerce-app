import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductItem({ product }) {
  if (!product) return null;

  // Take the product's price, make sure it's a number, and round it to 2 decimal places.
  // Then use string interpolation (the $ and curly braces) to add the dollar sign in front.
  // This makes sure the price always looks like $19.99, even if the original value was 19.9 or "19.9".
  const price = `$${Number(product.price).toFixed(2)}`;

  return (
    <article className="product-card">
      <div className="product-body">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <span className="price">{price}</span>
          <Link className="btn" to={`/product/${product.id}`} state={{ product }}>
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
