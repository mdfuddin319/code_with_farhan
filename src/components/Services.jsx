import React from "react";
import data from "../data/services.json";

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">What I Bring to the Table</h2>
        <p className="subtle">
          Full-stack capabilities — from planning and design to development and delivery.
        </p>

        <div className="grid services-grid">
          {data.map((s, i) => (
            <article className="card service-card shadow-hover" key={i}>
              <div className="service-icon">{s.icon}</div>
              <h4 className="service-title">{s.title}</h4>
              <p className="subtle service-desc">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
