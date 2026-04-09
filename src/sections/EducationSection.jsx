import React from "react";
import { motion } from "framer-motion";
import { FaLocationDot, FaCalendarDays, FaGraduationCap } from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/portfolioData";

function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Education" subtitle="Academic Journey" />

      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => (
          <motion.article
            key={item.institute}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="rounded-2xl border border-white/10 bg-slate-900/55 p-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <FaGraduationCap className="text-lg text-cyan-300" />
              <h3 className="text-lg font-semibold text-white">{item.institute}</h3>
            </div>

            <p className="text-slate-200">{item.degree}</p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <FaCalendarDays className="text-cyan-200" />
                {item.duration}
              </span>
              <span className="inline-flex items-center gap-2">
                <FaLocationDot className="text-cyan-200" />
                {item.location}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
