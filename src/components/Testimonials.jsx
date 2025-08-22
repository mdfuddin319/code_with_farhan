import React from "react";
import data from "../data/testimonials.json";

export default function Testimonials() {
  return (
    <section>
      <div className="section-title">Client Success Stories</div>
      <p className="subtle">Real feedback from founders & teams I’ve worked with.</p>
      <div className="grid testi-grid">
        {data.map((t, i) => (
          <article className="card testi-card shadow-hover" key={i}>
            <div className="testi-head">
              <div className="testi-avatar"></div>
              <div>
                <strong>{t.name}</strong><br />
                <small className="subtle">{t.role}</small>
              </div>
            </div>
            <p>“{t.quote}”</p>
          </article>
        ))}
      </div>
    </section>
  );
}
