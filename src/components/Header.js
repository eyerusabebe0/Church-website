import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <img
        src="https://www.seiyaku.com/images/cross/logo/ecc-large.png"
        alt="Church logo"
        width="80"
      />

      <h1>ወደ እግዚአብሔር ቤት እንኳን በደህና መጡ</h1>

      <nav>
        <Link to="/">Home</Link> |{' '}
        <Link to="/register">Register</Link> |{' '}
        <Link to="/service">Service</Link> |{' '}
        <Link to="/about">About</Link> |{' '}
        <Link to="/contact">Contact</Link> |{' '}
        <Link to="/qa">QA</Link>
      </nav>
    </header>
  );
}

export default Header;
