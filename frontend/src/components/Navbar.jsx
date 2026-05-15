import React from 'react';
import { Compass, User, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar animate-fade-in">
      <div className="nav-logo">
        <Compass size={28} className="logo-icon" />
        <span>Wanderlust</span>
      </div>
      <ul className="nav-links">
        <li><a href="#" className="active">Discover</a></li>
        <li><a href="#">Activities</a></li>
        <li><a href="#">AI Planner</a></li>
        <li><a href="#">Trips</a></li>
      </ul>
      <div className="nav-actions">
        <button className="icon-btn"><User size={20} /></button>
        <button className="icon-btn menu-btn"><Menu size={20} /></button>
      </div>
    </nav>
  );
};

export default Navbar;
