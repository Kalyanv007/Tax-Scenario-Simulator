import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">TAXSIM</Link>
      <div className="nav-links">
        <Link to="/basic">BASIC</Link>
        <Link to="/compare">COMPARE</Link>
        <Link to="/breakdown">BREAKDOWN</Link>
      </div>
    </nav>
  );
};

export default Navbar;
