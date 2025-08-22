import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function Process() {
  const processSteps = [
    {
      number: "1",
      title: "Discovery & Scoping",
      desc: "Understand goals, users, constraints"
    },
    {
      number: "2",
      title: "UX/UI Design",
      desc: "Flows, wireframes, visual design"
    },
    {
      number: "3",
      title: "Development & Integrations",
      desc: "APIs, authentication, CMS setup, CI/CD"
    },
    {
      number: "4",
      title: "QA & Testing",
      desc: "Accessibility, performance, security"
    },
    {
      number: "5",
      title: "Launch & Iterate",
      desc: "Monitor usage, improve continuously"
    }
  ];

  const highlights = [
    {
      title: "Toolset I Use",
      desc: "React, Node, PHP, WordPress, Vite, GitHub Actions"
    },
    {
      title: "What You Get",
      desc: "Clean codebase, docs, and a reusable component library"
    },
    {
      title: "Collaboration",
      desc: "Transparent updates and async-friendly communication"
    }
  ];

  return (
    <section className="process-section">
      <h2 className="section-title">Our Development Process</h2>

      <div className="grid split">
        {/* Left: Steps */}
        <div className="card process-card">
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <div className="row step-row" key={index}>
                <span className="step-number">{step.number}</span>
                <div>
                  <strong>{step.title}</strong>
                  <br />
                  <small className="subtle">{step.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Highlights */}
        <div className="card process-card">
          <div className="process-highlights">
            {highlights.map((item, index) => (
              <div className="row highlight-row" key={index}>
                <FaCheckCircle className="check-icon" />
                <div>
                  <strong>{item.title}</strong>
                  <br />
                  <small className="subtle">{item.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
