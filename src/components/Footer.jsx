import React from "react";

export default function Footer() {
  return (
    <footer className="footer dark-footer">
      <div className="container footer-grid">
        <div className="footer-column">
          <h4>Start a Project</h4>
          <p>Let’s build something great together.</p>
        </div>
        <div className="footer-column">
          <h4>Services</h4>
          <p>Design · Development · CMS</p>
        </div>
        <div className="footer-column">
          <h4>Tools</h4>
          <p>PHP · React · MySQL · Vite</p>
        </div>
        <div className="footer-column">
          <h4>Contact</h4>
          <a href="mailto:mdfarhanuddin319@gmail.com">
            mdfarhanuddin319@gmail.com
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <small>© {new Date().getFullYear()} Md. Farhanuddin. All rights reserved.</small>
      </div>
    </footer>
  );
}
