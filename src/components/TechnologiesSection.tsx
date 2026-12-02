"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa6";
import { SiSpringboot, SiAngular, SiReact, SiNextdotjs } from "react-icons/si";
import { BsDatabaseFill } from "react-icons/bs";

export default function TechnologiesSection() {
  const technologies = [
    {
      name: "Java",
      icon: <FaJava size={24} color="#EA2D2E" />,
      glow: "rgba(234, 45, 46, 0.45)",
    },
    {
      name: "Spring Boot",
      icon: <SiSpringboot size={22} color="#6DB33F" />,
      glow: "rgba(109, 179, 63, 0.45)",
    },
    {
      name: "Angular",
      icon: <SiAngular size={22} color="#DD0031" />,
      glow: "rgba(221, 0, 49, 0.45)",
    },
    {
      name: "SQL",
      icon: <BsDatabaseFill size={20} color="#38BDF8" />,
      glow: "rgba(56, 189, 248, 0.45)",
    },
    {
      name: "React",
      icon: <SiReact size={22} color="#61DAFB" />,
      glow: "rgba(97, 218, 251, 0.45)",
    },
    {
      name: "Next.js",
      icon: <SiNextdotjs size={22} color="#FFFFFF" />,
      glow: "rgba(255, 255, 255, 0.45)",
    },
  ];

  return (
    <section
      className="trusted-brands"
      style={{ transform: "translateZ(0)" }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="trusted-container"
      >
        <div className="trusted-label">
          <p>Core Technologies</p>
          <p style={{ color: "rgba(255, 255, 255, 0.48)", fontWeight: 400 }}>I Work With</p>
        </div>
        <div className="brands-list">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="brand-item"
              style={{
                "--brand-glow": tech.glow,
              } as React.CSSProperties}
            >
              <span className="brand-icon">{tech.icon}</span>
              <span className="brand-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
