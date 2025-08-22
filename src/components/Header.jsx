import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-container">
        {/* Logo or Brand */}
        <div className="logo">
          <a href="#hero">Md. Farhanuddin</a>
        </div>

        {/* Navigation Links */}
        <nav className="nav">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* CTA Button */}
        <div className="header-cta">
          <a href="#contact" className="btn small primary">
            Start a Project
          </a>
        </div>
      </div>
    </header>
  );
}
