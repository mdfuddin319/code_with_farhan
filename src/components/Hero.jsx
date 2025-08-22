import React from "react";
import { FaArrowRight } from "react-icons/fa";
import profileImage from "../assets/profile.jpg";

export default function Hero() {
  return (
    <header className="hero dark-theme">
      <div className="container hero-container">
        {/* Left: Text Block */}
        <div className="hero-text">
          <h1 className="hero-heading">
            Turning <span className="highlight">Ideas</span> Into
            <br /> Exceptional <span className="highlight">Digital Products</span>
          </h1>

          <p className="hero-subtitle">
            I'm <strong>Md. Farhanuddin</strong>, a full-stack designer & developer
            who builds beautiful, scalable, and user-focused web experiences.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn primary">
              Start a Project <FaArrowRight />
            </a>
            <a href="#projects" className="btn secondary">
              View My Work
            </a>
          </div>
        </div>

        {/* Right: Circular Image */}
        <div className="hero-image">
          <div className="image-wrapper shadow-hover">
            <img
              src={profileImage}
              alt="Portrait of Md. Farhanuddin"
              className="profile-photo circle"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
