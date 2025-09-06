import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function ProductDetail() {
  const { state } = useLocation();
  const product = state?.product; // passed via <Link state={{ product }}>
  // useLocation() is a React Router hook that gives you info about the current URL/location.
  // It returns an object with properties like pathname, search, hash, and state.
  // We use "state" to get data passed from another page (like product info).
  //
  // Using "const product = state?.product;" is better and simpler than:
  // let product;
  // if (state && state.product) {
  //   product = state.product;
  // } else {
  //   product = undefined;
  // }
  // Optional chaining (?.) is shorter, easier to read, and avoids errors if state is undefined.

  if (!product) {
    return (
      <section className="container">
        <h1 className="page-title">Product</h1>
        <p className="muted">Product not found. Go back to the list and choose a product.</p>
        {/*
          I thought about using id here instead of className, like id="page-title" or id="muted".
          But className is better for styling multiple elements and is the standard way in React and CSS.
          id should be unique and is mostly for targeting a single element, so className makes more sense for reusable styles.
        */}
        <Link className="btn" to="/">Back to products</Link>
      </section>
    );
  }

    // Using <Link> for navigation is recommended in React Router.
    // Your idea: use <button id="backBtn" onClick={...}>Back to products</button>
    // But <Link> is simpler and clearer for navigation between pages.
    // <button> would need extra code (useNavigate, onClick handler) to change routes.
    // <Link> automatically handles navigation and works with React Router's routing system.

  const price = `$${Number(product.price).toFixed(2)}`;
  // Copilot Suggested - Tried to type: const price = '$' + Number(product.price).toFixed(2);
  // Using string interpolation (template literals) is cleaner and easier to read.
  // It avoids manual string concatenation and is the modern JavaScript standard for combining variables and strings.

  return (
    <section className="container">
      <article className="product-card" style={{ maxWidth: 720, margin: '0 auto' }}>
        <div className="product-body">
          <h1 className="page-title" style={{ marginTop: 0 }}>{product.name}</h1>
          <p className="product-desc">{product.description}</p>

          <div className="product-footer">
            <span className="price">{price}</span>
            <Link className="btn" to="/">Back</Link>
            {/*
              Using <Link> for navigation is recommended in React Router.
              You wanted to use <button id="backBtn" onClick={...}>Back</button>,
              but <Link> is simpler and clearer for navigation between pages.
              <button> would need extra code (useNavigate, onClick handler) to change routes.
              <Link> automatically handles navigation and works with React Router's routing system.
            */}
          </div>
        </div>
      </article>
    </section>
  );
}
