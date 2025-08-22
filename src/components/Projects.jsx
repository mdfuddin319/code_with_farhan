import React from "react";

const projects = [
  {
    title: "Job Portal",
    description: "A fully functional job portal built using PHP and MySQL to connect employers and job seekers seamlessly.",
    image: "src/assets/job-portal.jpg", // Replace with actual image path
    link: "https://your-job-portal-link.com"
  },
  {
    title: "Nebulatech BBS Pvt Ltd Website",
    description: "Developed a modern and responsive corporate website for Nebulatech BBS Pvt Ltd showcasing their services and portfolio.",
    image: "src/assets/nebulatech-website.jpg", // Replace with actual image path
    link: "https://www.nebulatechbbspvtltd.com/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Interactive Portfolio</h2>
        <p className="subtle">Explore a few selected case studies and UI builds.</p>

        <div className="grid projects-grid">
          {projects.map((p, i) => (
            <article className="card project-card shadow-hover" key={i}>
              <div className="project-image">
                <img src={p.image} alt={p.title} />
              </div>
              <div className="project-content">
                <h3>{p.title}</h3>
                <p className="subtle" style={{ textAlign: "left" }}>{p.description}</p>
                <div className="project-meta">
                  <a
                    className="btn secondary"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project
                  </a>
                  <small className="kbd">Case Study</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
