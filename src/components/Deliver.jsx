import React from "react";
import { FaCode, FaPalette, FaCogs } from "react-icons/fa";

export default function Deliver() {
  const items = [
    {
      title: "Web Development",
      desc: "Modern, high-performance websites and apps using React, SPAs, PWAs, and dashboards.",
      icon: <FaCode size={28} />
    },
    {
      title: "UX/UI Design",
      desc: "Clean, component-driven, and accessible interfaces focused on great user experience.",
      icon: <FaPalette size={28} />
    },
    {
      title: "End-to-End Solutions",
      desc: "From idea and planning to final deployment, I cover the full product lifecycle.",
      icon: <FaCogs size={28} />
    }
  ];

  return (
    <section className="deliver-section">
      <div className="section-header">
        <h2 className="section-title">What I Deliver</h2>
        <p className="subtle">
          Practical, results-driven websites & apps — built to scale and perform.
        </p>
      </div>

      <div className="grid deliver-grid">
        {items.map((item, i) => (
          <article className="card deliver-card shadow-hover" key={i}>
            <div className="icon">{item.icon}</div>
            <h4>{item.title}</h4>
            <p className="subtle">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="cta-center">
        <a className="btn" href="#contact">
          Ready to Transform Your Business?
        </a>
      </div>
    </section>
  );
}
