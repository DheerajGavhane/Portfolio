import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/ContactForm";
import { personalInfo } from "../data/portfolioData";
import { SiGmail } from "react-icons/si";

/* ─── Real-color brand SVG logos ─────────────────────────────────────────── */

const GmailLogo = () => <SiGmail size={26} color="#EA4335" />;

const GitHubLogo = () => (
  <svg viewBox="0 0 24 24" width={26} height={26} fill="#ffffff">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577
      0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7
      3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236
      1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93
      0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23
      .96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23
      .645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475
      5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57
      C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedInLogo = () => (
  <svg viewBox="0 0 24 24" width={26} height={26} fill="#0A66C2">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853
      0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85
      3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0
      0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
  </svg>
);

/* ─── Link cards data ─────────────────────────────────────────────────────── */
const contactLinks = [
  {
    id:      "gmail",
    label:   "dhanrajgavhane1@gmail.com",
    display: "dhanrajgavhane1@gmail.com",
    href:    "mailto:dhanrajgavhane1@gmail.com",
    logo:    <GmailLogo />,
    bg:      "rgba(234,67,53,0.08)",
    border:  "rgba(234,67,53,0.25)",
    hoverBg: "rgba(234,67,53,0.14)",
    color:   "#ea4335",
    note:    "Drop me an email anytime",
  },
  {
    id:      "github",
    label:   "GitHub",
    display: "github.com/DheerajGavhane",
    href:    "https://github.com/DheerajGavhane",
    logo:    <GitHubLogo />,
    bg:      "rgba(255,255,255,0.05)",
    border:  "rgba(255,255,255,0.15)",
    hoverBg: "rgba(255,255,255,0.10)",
    color:   "#ffffff",
    note:    "Check out my projects & code",
  },
  {
    id:      "linkedin",
    label:   "LinkedIn",
    display: "linkedin.com/in/dheeraj-gavhane",
    href:    "https://www.linkedin.com/in/dheeraj-gavhane-5b672128a/",
    logo:    <LinkedInLogo />,
    bg:      "rgba(10,102,194,0.08)",
    border:  "rgba(10,102,194,0.28)",
    hoverBg: "rgba(10,102,194,0.16)",
    color:   "#0A66C2",
    note:    "Let's connect professionally",
  },
];

/* ─── Component ──────────────────────────────────────────────────────────── */
function ContactSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Contact Me" subtitle="Let's Connect" />

      <div className="grid gap-6 lg:grid-cols-2">

        {/* ── Left: Info + real-color link cards ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          style={{
            borderRadius: "18px",
            border:       "1px solid rgba(255,255,255,0.08)",
            background:   "linear-gradient(145deg,rgba(15,23,42,0.96),rgba(8,14,30,0.98))",
            padding:      "1.75rem",
            boxShadow:    "0 6px 32px rgba(0,0,0,0.4)",
          }}
        >
          {/* Heading */}
          <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: "1.2rem", margin: "0 0 10px" }}>
            Open to Collaboration
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.7, margin: "0 0 1.6rem" }}>
            Interested in discussing full-stack development, backend systems, or
            product ideas? Feel free to reach out through any of the channels below.
          </p>

          {/* Link Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {contactLinks.map(({ id, logo, display, href, note, bg, border, hoverBg, color }) => (
              <a
                key={id}
                href={href}
                target={id !== "gmail" ? "_blank" : undefined}
                rel="noreferrer"
                onMouseEnter={() => setHovered(id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display:        "flex",
                  alignItems:     "center",
                  gap:            "14px",
                  padding:        "0.85rem 1rem",
                  borderRadius:   "12px",
                  border:         `1px solid ${hovered === id ? color + "55" : border}`,
                  background:     hovered === id ? hoverBg : bg,
                  textDecoration: "none",
                  transform:      hovered === id ? "translateX(5px)" : "translateX(0)",
                  transition:     "all 0.25s ease",
                  cursor:         "pointer",
                }}
              >
                {/* Logo bubble */}
                <div style={{
                  width: 44, height: 44, borderRadius: "10px", flexShrink: 0,
                  background: hovered === id ? `${color}18` : "rgba(255,255,255,0.04)",
                  border: `1px solid ${color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "background 0.25s",
                }}>
                  {logo}
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    color: hovered === id ? color : "#e2e8f0",
                    fontWeight: 600, fontSize: "0.875rem",
                    margin: 0, transition: "color 0.25s",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}>
                    {display}
                  </p>
                  <p style={{ color: "#475569", fontSize: "0.73rem", margin: "2px 0 0" }}>
                    {note}
                  </p>
                </div>

                {/* Arrow */}
                <svg
                  viewBox="0 0 24 24" fill="none" stroke={hovered === id ? color : "#475569"}
                  strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                  width={16} height={16} style={{ flexShrink: 0, transition: "stroke 0.25s" }}
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </motion.div>

        {/* ── Right: Contact Form ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
