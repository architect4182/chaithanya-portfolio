"use client";

import { motion } from "framer-motion";

export default function ExperienceSection() {
  const experiences = [
    {
      role: "Information Technology Analyst",
      company: "NTT DATA",
      logo: "https://api.companyenrich.com/logo/nttdata.com",
      year: "July 2022 - Present",
      desc: [
        <>Engineered RESTful APIs and microservices using Java 11, Spring Boot, and Spring Security (RBAC) for core enterprise insurance workflows.</>,
        <>Integrated internal and external SOAP and REST services across policy lifecycle, endorsements, renewals, and claims modules.</>,
        <>Optimized Oracle and Microsoft SQL Server queries, improving data retrieval performance by <strong style={{ color: "var(--accent-primary)" }}>20%</strong>.</>,
        <>Built modular Angular interfaces with lazy loading and route optimization, boosting frontend efficiency by <strong style={{ color: "var(--accent-primary)" }}>25%</strong> and cutting load times by <strong style={{ color: "var(--accent-primary)" }}>30%</strong>.</>,
      ],
    },
  ];

  return (
    <motion.section
      id="experience"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="section-container"
      style={{ transform: "translateZ(0)" }}
    >
      <div style={{ marginBottom: "2.5rem" }}>
        <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
          Career
        </span>
        <h2 className="section-title" style={{ marginBottom: 0, marginTop: "0.5rem" }}>
          Experience
        </h2>
      </div>

      <div className="experience-layout">
        <div className="experience-timeline-container" style={{ transform: "translateZ(0)" }}>
          <div className="experience-list">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                className="experience-item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transform: "translateZ(0)" }}
              >
                <div className="timeline-dot"></div>
                <div className="date-badge">{exp.year}</div>
                <div className="exp-header">
                  <h3>{exp.role}</h3>
                </div>

                <div className="exp-company" style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginTop: "0.6rem", marginBottom: "1.4rem" }}>
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    style={{
                      height: "32px",
                      width: "32px",
                      objectFit: "contain",
                      borderRadius: "6px",
                    }}
                  />
                  <span style={{ color: "var(--text-white)", fontSize: "1.05rem", fontWeight: 600 }}>
                    {exp.company}
                  </span>
                </div>

                <div className="exp-desc">
                  <ul>
                    {exp.desc.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
