import React from "react";
import { motion } from "framer-motion";

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">
        {subtitle}
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">{title}</h2>
    </motion.div>
  );
}

export default SectionHeading;
