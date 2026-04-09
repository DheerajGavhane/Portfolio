import React from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaCube,
  FaDatabase,
  FaJava,
  FaPython,
  FaServer,
  FaScrewdriverWrench,
} from "react-icons/fa6";
import { FaHtml5, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiCplusplus,
  SiGithub,
  SiIntellijidea,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiRender,
  SiExpress,
  SiFirebase,
  SiPostman,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import { skillCategories } from "../data/portfolioData";

const icons = {
  "Programming Languages": FaCode,
  "Frontend Development": FaCube,
  "Backend Development": FaServer,
  "Databases & Data Technologies": FaDatabase,
  "Tools & Platforms": FaScrewdriverWrench,
  "Development Environment": FaScrewdriverWrench,
};

const skillLogoMap = {
  "C++": SiCplusplus,
  Java: FaJava,
  "JavaScript": SiJavascript,
  Python: FaPython,
  "React.js": SiReact,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  "Pinecone (Vector Database)": FaDatabase,
  "Git & GitHub": SiGithub,
  Firebase: SiFirebase,
  Postman: SiPostman,
  Vercel: SiVercel,
  Render: SiRender,
  "VS Code": VscVscode,
  "IntelliJ IDEA": SiIntellijidea,
};

const skillColorMap = {
  "C++": "#00599C",
  Java: "#F89820",
  "JavaScript": "#F7DF1E",
  Python: "#3776AB",
  "React.js": "#61DAFB",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  "Tailwind CSS": "#38BDF8",
  "Node.js": "#3C873A",
  "Express.js": "#F5F5F5",
  MongoDB: "#47A248",
  MySQL: "#4479A1",
  PostgreSQL: "#336791",
  "Pinecone (Vector Database)": "#10B981",
  "Git & GitHub": "#F05032",
  Firebase: "#FFCA28",
  Postman: "#FF6C37",
  Vercel: "#FFFFFF",
  Render: "#8B5CF6",
  "VS Code": "#007ACC",
  "IntelliJ IDEA": "#FE315D",
};

function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Skills" subtitle="Tech Stack" />

      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((category, index) => {
          const Icon = icons[category.title] || FaCode;

          return (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-slate-900/55 p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <Icon className="text-lg text-orange-300" />
                <h3 className="text-xl font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => {
                  const SkillIcon = skillLogoMap[skill.name] || FaCode;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="interactive flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5"
                    >
                      <SkillIcon
                        className="text-2xl"
                        style={{ color: skillColorMap[skill.name] || "#e2e8f0" }}
                      />
                      <span className="text-sm text-slate-200">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsSection;
