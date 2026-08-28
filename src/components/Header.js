import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to="/" className="site-header__brand">
          <img
            className="site-header__logo"
            src="https://www.seiyaku.com/images/cross/logo/ecc-large.png"
            alt="Church logo"
          />
          <h1 className="site-header__title">የእግዚአብሔር ቤት</h1>
        </Link>

        <nav className="site-nav" aria-label="ዋና ማውጫ">
          <Link to="/register">Register</Link>
          <Link to="/service">Service</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/qa">QA</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;