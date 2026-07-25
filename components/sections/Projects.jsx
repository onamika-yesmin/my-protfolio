import { motion } from "framer-motion";
import { useContext } from "react";
import { NavigateContext } from "../NavigateProvider";
import ProjectCard from "../ProjectCard";
import projects from "../data/projects";
import { animationConfig } from "../../utils/animations";

const Projects = () => {
  const { projectsRef } = useContext(NavigateContext);

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="relative mx-auto max-w-7xl overflow-x-hidden px-4 py-20 sm:px-6 md:px-12 md:py-32 lg:px-12 lg:py-32"
    >
      {/* Section Header */}
      <motion.div
        initial={animationConfig.slideUp.initial}
        whileInView={animationConfig.slideUp.animate}
        whileHover={{ y: -4, transition: { duration: 0.25 } }}
        transition={animationConfig.slideUp.transition}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-24 px-4"
      >
        <div className="section-eyebrow-row section-eyebrow-row--center max-w-4xl mx-auto">
          <span className="section-eyebrow-line" />
          <span className="section-eyebrow-label">Selected Work</span>
        </div>
        <h2 className="section-display-title max-w-5xl mx-auto">
          Featured <span className="section-display-title-accent">Projects</span>
        </h2>
        <p className="section-subtitle mt-6">
          Here are some of my recent works and featured projects
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-sky-400 mx-auto rounded-full mt-8" />
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        variants={animationConfig.containerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
