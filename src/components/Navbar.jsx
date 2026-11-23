import React from 'react';
import { navLinks } from '../data/portfolioData';

export default function Navbar() {
  return (
    <header className="topbar">
      <a className="brand" href="#home">
        Jerry Felix
      </a>
      <nav className="nav">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
