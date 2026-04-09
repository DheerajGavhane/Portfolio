import React from "react";
import { personalInfo } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="border-t border-white/10 py-6">
      <div className="mx-auto max-w-6xl px-5 text-sm text-slate-400 md:px-8">
        <p>
          {new Date().getFullYear()} {personalInfo.name}. Built with React,
          Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
