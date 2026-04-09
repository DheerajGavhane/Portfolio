import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaFolderOpen } from "react-icons/fa6";
import TypingText from "../components/TypingText";
import { personalInfo } from "../data/portfolioData";
import profileImage from "../assets/linkedin.jpg";

function HeroSection() {
  return (
    <section id="hero" className="mx-auto max-w-6xl px-5 pb-24 pt-20 md:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-orange-300"
          >
            {personalInfo.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl font-black leading-tight text-white md:text-6xl"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-4 text-xl font-semibold text-cyan-200 md:text-2xl"
          >
            <TypingText text={personalInfo.role} />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="interactive inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <FaFolderOpen />
              View Projects
            </a>
            <a
              href="#contact"
              className="interactive inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200"
            >
              <FaEnvelope />
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mx-auto w-full max-w-[240px] sm:max-w-[255px] lg:ml-auto"
        >
          <div className="rounded-3xl border border-cyan-300/25 bg-slate-900/45 p-2.5 shadow-2xl shadow-cyan-950/40 backdrop-blur-sm">
            <img
              src={profileImage}
              alt="Dheeraj Gavhane portrait"
              className="w-full rounded-2xl object-cover object-center"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
