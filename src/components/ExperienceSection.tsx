"use client";

import { motion } from "framer-motion";
import { AiFillOpenAI } from "react-icons/ai";

const FigmaIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
  </svg>
);

const GrokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 34 33" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
    <path
      d="M13.2371 21.0407L24.3186 12.8506C24.8619 12.4491 25.6384 12.6057 25.8973 13.2294C27.2597 16.5185 26.651 20.4712 23.9403 23.1851C21.2297 25.8989 17.4581 26.4941 14.0108 25.1386L10.2449 26.8843C15.6463 30.5806 22.2053 29.6665 26.304 25.5601C29.5551 22.3051 30.562 17.8683 29.6205 13.8673L29.629 13.8758C28.2637 7.99809 29.9647 5.64871 33.449 0.844576C33.5314 0.730667 33.6139 0.616757 33.6964 0.5L29.1113 5.09055V5.07631L13.2343 21.0436"
      fill="currentColor"
    />
    <path
      d="M10.9503 23.0313C7.07343 19.3235 7.74185 13.5853 11.0498 10.2763C13.4959 7.82722 17.5036 6.82767 21.0021 8.2971L24.7595 6.55998C24.0826 6.07017 23.215 5.54334 22.2195 5.17313C17.7198 3.31926 12.3326 4.24192 8.67479 7.90126C5.15635 11.4239 4.0499 16.8403 5.94992 21.4622C7.36924 24.9165 5.04257 27.3598 2.69884 29.826C1.86829 30.7002 1.0349 31.5745 0.36364 32.5L10.9474 23.0341"
      fill="currentColor"
    />
  </svg>
);

const MicrosoftIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }} aria-hidden="true">
    <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
    <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
    <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
    <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
  </svg>
);

export default function ExperienceSection() {
  const aiTools: Array<{
    name: string;
    domain?: string;
    slug?: string;
    color?: string;
    icon?: React.ReactNode;
  }> = [
      { name: "ChatGPT", icon: <AiFillOpenAI size={16} color="#FFFFFF" /> },
      { name: "Claude", slug: "claude", color: "D97757" },
      { name: "Google Gemini", domain: "gemini.google.com" },
      { name: "Copilot", slug: "githubcopilot", color: "white" },
      { name: "Grok", icon: <GrokIcon size={16} /> },
      { name: "Codex", icon: <AiFillOpenAI size={16} color="#10A37F" /> },
      { name: "Antigravity", domain: "antigravity.google" },
      { name: "Figma", icon: <FigmaIcon size={16} /> },
      { name: "Framer", slug: "framer", color: "white" },
    ];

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

  const credentials: Array<{
    title: string;
    subtitle: string;
    link: string;
    logo?: string;
    icon?: React.ReactNode;
  }> = [
      {
        title: "Agentic AI Business Solutions Architect Expert",
        subtitle: "AB 100 • Microsoft Certified • Expert",
        link: "https://learn.microsoft.com/en-us/users/chaithanyapedhagali-6544/credentials/e71bec39af4b81eb?ref=https%3A%2F%2Fwww.linkedin.com%2F",
        icon: <MicrosoftIcon size={24} />,
      },
      {
        title: "Azure AI Apps and Agents Developer Associate",
        subtitle: "AI 103 • Microsoft Certified • Associate",
        link: "https://learn.microsoft.com/en-us/users/ChaithanyaPedhagali-6544/credentials/5DC9A0BDE6777F27?ref=https%3a%2f%2fwww.linkedin.com%2f",
        icon: <MicrosoftIcon size={24} />,
      },
      {
        title: "Verified Digital Badge Wallet",
        subtitle: "Skillsoft • 200+ Verified Certifications",
        link: "https://skillsoft.digitalbadges.skillsoft.com/profile/chaithanyapedhagali653656/wallet",
        logo: "https://api.companyenrich.com/logo/skillsoft.com",
      },
      {
        title: "Introduction to Artificial Intelligence",
        subtitle: "IBM (Coursera) • Aug 2020",
        link: "https://coursera.org/verify/6KWARKMGZ8BT",
        logo: "https://api.companyenrich.com/logo/ibm.com",
      },
      {
        title: "Introduction to Python",
        subtitle: "DataCamp • Verified",
        link: "https://www.datacamp.com/completed/statement-of-accomplishment/course/6004d9aef8eeac2762313d46d643901664b33c06",
        logo: "https://api.companyenrich.com/logo/datacamp.com",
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
          Career &amp; Credentials
        </span>
        <h2 className="section-title" style={{ marginBottom: 0, marginTop: "0.5rem" }}>
          Experience
        </h2>
      </div>

      <div className="experience-layout">
        {/* Left Column: Work Timeline */}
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

        {/* Right Column: Open Editorial Credentials & Ecosystem */}
        <motion.div
          className="experience-sidebar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <span className="stat-label" style={{ display: "block", marginBottom: "1rem" }}>
              Verified Credentials
            </span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {credentials.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credential-row"
                >
                  {cert.icon ? (
                    <span
                      style={{
                        width: "28px",
                        height: "28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {cert.icon}
                    </span>
                  ) : (
                    <img
                      src={cert.logo}
                      alt={cert.title}
                      loading="lazy"
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "6px",
                        objectFit: "contain",
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: "var(--text-white)", fontSize: "0.92rem", fontWeight: 600, lineHeight: 1.3 }}>
                      {cert.title}
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.78rem", marginTop: "0.15rem" }}>
                      {cert.subtitle}
                    </div>
                  </div>
                  <span className="credential-arrow" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: "0.5rem" }}>
            <span className="stat-label" style={{ marginBottom: "1rem", display: "block" }}>
              AI &amp; Design Ecosystem
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem 1.35rem" }}>
              {aiTools.map((tool) => (
                <div
                  key={tool.name}
                  className="ai-inline-item"
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "16px", height: "16px" }}>
                    {tool.slug ? (
                      <img
                        src={`https://cdn.simpleicons.org/${tool.slug}${tool.color ? `/${tool.color}` : ""}`}
                        alt={`${tool.name} logo`}
                        width={16}
                        height={16}
                        loading="lazy"
                        style={{ display: "block" }}
                      />
                    ) : tool.domain ? (
                      <img
                        src={`https://api.companyenrich.com/logo/${tool.domain}`}
                        alt={`${tool.name} logo`}
                        width={16}
                        height={16}
                        loading="lazy"
                        style={{ display: "block", objectFit: "contain" }}
                      />
                    ) : (
                      tool.icon
                    )}
                  </div>
                  <span style={{ color: "rgba(255, 255, 255, 0.85)", fontSize: "0.88rem", fontWeight: 500 }}>
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
