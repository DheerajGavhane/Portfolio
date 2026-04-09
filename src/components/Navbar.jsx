import React, { useState, useEffect, useRef } from "react";
import { FaDownload } from "react-icons/fa6";
import { personalInfo } from "../data/portfolioData";

const navLinks = [
  { label: "About",        href: "#about",        id: "about"        },
  { label: "Education",    href: "#education",    id: "education"    },
  { label: "Skills",       href: "#skills",       id: "skills"       },
  { label: "Projects",     href: "#projects",     id: "projects"     },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Contact",      href: "#contact",      id: "contact"      },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen]       = useState(false);
  const observerRef = useRef(null);

  // IntersectionObserver – watches each section and marks the one in view
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    // Also observe hero section so "none" is not highlighted on landing
    const hero = document.getElementById("hero");
    if (hero) observerRef.current.observe(hero);

    return () => observerRef.current && observerRef.current.disconnect();
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        {/* Logo */}
        <a href="#hero" className="interactive text-lg font-semibold text-white">
          Dheeraj<span className="text-cyan-300">.dev</span>
        </a>

        {/* ── Desktop Links ─────────────────────────────────────────── */}
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map(({ label, href, id }) => {
            const isActive = activeSection === id;
            return (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setActiveSection(id)}
                  style={{
                    color:          isActive ? "#67e8f9" : "#cbd5e1",
                    borderBottom:   isActive ? "2px solid #67e8f9" : "2px solid transparent",
                    paddingBottom:  "3px",
                    fontWeight:     isActive ? 700 : 400,
                    transition:     "color 0.25s, border-color 0.25s",
                    textDecoration: "none",
                    display:        "inline-block",
                  }}
                  className="interactive"
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Resume Button + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.resume}
            download
            className="interactive inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <FaDownload />
            Resume
          </a>

          {/* Mobile toggle */}
          <button
            className="flex flex-col gap-[5px] md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block", width: 22, height: 2, background: "#94a3b8", borderRadius: 2,
                transition: "transform 0.3s, opacity 0.3s",
                transform: mobileOpen ? "rotate(45deg) translateY(7px)" : "none",
              }}
            />
            <span
              style={{
                display: "block", width: 22, height: 2, background: "#94a3b8", borderRadius: 2,
                opacity: mobileOpen ? 0 : 1, transition: "opacity 0.3s",
              }}
            />
            <span
              style={{
                display: "block", width: 22, height: 2, background: "#94a3b8", borderRadius: 2,
                transition: "transform 0.3s, opacity 0.3s",
                transform: mobileOpen ? "rotate(-45deg) translateY(-7px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile Dropdown ──────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(2,6,23,0.97)",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "0.75rem 1.25rem 1rem",
          }}
        >
          {navLinks.map(({ label, href, id }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={label}
                href={href}
                onClick={() => { setActiveSection(id); setMobileOpen(false); }}
                style={{
                  display:       "block",
                  padding:       "0.6rem 0.75rem",
                  marginBottom:  "4px",
                  borderRadius:  "8px",
                  borderLeft:    isActive ? "3px solid #67e8f9" : "3px solid transparent",
                  color:         isActive ? "#67e8f9" : "#cbd5e1",
                  fontWeight:    isActive ? 700 : 400,
                  background:    isActive ? "rgba(103,232,249,0.06)" : "transparent",
                  textDecoration:"none",
                  transition:    "all 0.25s ease",
                  fontSize:      "0.95rem",
                }}
              >
                {label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default Navbar;
