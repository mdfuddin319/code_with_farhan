import React from "react";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaWordpressSimple,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaLaravel,
} from "react-icons/fa";

export default function Skills() {
  const items = [
    { icon: <FaReact color="#61DBFB" />, label: "React" },
    { icon: <FaJs color="#F7DF1E" />, label: "JavaScript" },
    { icon: <FaHtml5 color="#E34F26" />, label: "HTML5" },
    { icon: <FaCss3Alt color="#1572B6" />, label: "CSS3" },
    { icon: <FaPhp color="#777BB4" />, label: "PHP" },
    { icon: <FaLaravel color="#FF2D20" />, label: "Laravel" },
    { icon: <FaWordpressSimple color="#21759B" />, label: "WordPress" },
    { icon: <FaNodeJs color="#68A063" />, label: "Node.js" },
    { icon: <FaDatabase color="#f29111" />, label: "MySQL" },
    { icon: <FaGitAlt color="#F1502F" />, label: "Git" },
    { icon: <FaGithub color="#ffffff" />, label: "GitHub" },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Tech I Work With</h2>
        <p className="subtle">From design systems to backend frameworks and version control.</p>

        <div className="skill-strip">
          {items.map((it, i) => (
            <div className="skill-pill shadow-hover" key={i} title={it.label}>
              <div className="skill-icon">{it.icon}</div>
              <small>{it.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
