import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <header className="site-header">
      <div className="container">
        <Link
          to="/"
          className="brand"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          Modern Must-Haves
        </Link>
      </div>
    </header>
  );
}
