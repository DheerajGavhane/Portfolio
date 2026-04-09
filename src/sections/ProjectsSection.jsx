import React from "react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolioData";

function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Projects" subtitle="Selected Work" />
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
