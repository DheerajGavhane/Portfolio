import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { aboutHighlights, stats } from "../data/portfolioData";

function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="About Me" subtitle="Who I Am" />

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 lg:col-span-3"
        >
          <p className="text-base leading-relaxed text-slate-300">
            Full-stack developer with experience in React, Node.js, and Django.
            Strong in authentication and scalable backend systems with a solid
            foundation in DSA, DBMS, and OS.
          </p>
          <ul className="mt-5 space-y-3">
            {aboutHighlights.map((point) => (
              <li key={point} className="flex items-start gap-3 text-slate-200">
                <span className="mt-2 h-2 w-2 rounded-full bg-orange-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
          {stats.map((item, index) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-center"
            >
              <h3 className="text-3xl font-extrabold text-cyan-200">
                {item.value}
              </h3>
              <p className="mt-2 text-sm uppercase tracking-wider text-slate-300">
                {item.label}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
