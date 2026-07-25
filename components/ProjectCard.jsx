import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaRocket, FaCode, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { animationConfig } from "../utils/animations";

const ProjectCard = ({ project }) => {
  const techStack = Array.isArray(project.techStack) ? project.techStack : [];

  return (
    <motion.div
      initial={animationConfig.slideUp.initial}
      whileInView={animationConfig.slideUp.animate}
      transition={animationConfig.slideUp.transition}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ scale: 1.015, y: -8, transition: { duration: 0.35, ease: [0.34, 1.56, 0.64, 1] } }}
      className="group relative h-[min(28rem,calc(100svh-8rem))] min-h-[22rem] w-full min-w-0 overflow-hidden rounded-[1.75rem] border border-white/5 bg-[#0d121f] transition-all duration-500 hover:border-blue-400/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_32px_rgba(59,130,246,0.18)] sm:h-[min(31.25rem,90svh)] sm:min-h-[26rem] sm:rounded-[2.5rem]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b13] via-[#070b13]/70 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="absolute left-4 right-4 top-4 z-20 flex items-start justify-between gap-2 sm:left-6 sm:right-6 sm:top-6">
        <div className="flex max-w-[65%] flex-wrap gap-2 sm:max-w-[70%]">
          {techStack.slice(0, 3).map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 bg-black/50 backdrop-blur-xl border border-white/10 text-[10px] text-sky-400 font-bold uppercase tracking-wider rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-[-10px] group-hover:translate-y-0"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-100">
            {project.githubClient && (
              <a
                href={project.githubClient}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all hover:bg-blue-500 hover:text-white sm:p-3"
                title="View Code"
              >
                <FaGithub className="h-[1.05rem] w-[1.05rem] sm:h-[1.125rem] sm:w-[1.125rem]" />
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all hover:bg-sky-400 hover:text-slate-900 sm:p-3"
                title="Live Demo"
              >
                <FaExternalLinkAlt className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            )}
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 p-3 text-white shadow-[0_0_30px_rgba(59,130,246,0.45)] transition-transform duration-500 group-hover:rotate-12 sm:rounded-3xl sm:p-4">
            <FaRocket className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-8">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-sky-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:text-[10px] sm:tracking-[0.3em]">
            <div className="h-px w-6 bg-sky-400/50 sm:w-8" />
            <FaCode className="shrink-0 text-xs sm:text-sm" />
            <span>Featured Project</span>
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black leading-tight tracking-tight text-white transition-colors duration-300 group-hover:text-sky-300 sm:text-3xl md:text-4xl">
              {project.name}
            </h3>
            <div className="h-1 w-0 group-hover:w-20 bg-gradient-to-r from-blue-500 to-sky-400 transition-all duration-500" />
          </div>

          <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0">
            {project.description ||
              "A high-performance solution built with precision, focusing on user experience and modern architecture."}
          </p>

          <div className="flex flex-col items-stretch gap-4 pt-3 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
            <Link
              href={`/projects/${project.id}`}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-center text-xs font-bold text-white backdrop-blur-md transition-all duration-500 group/btn hover:border-blue-400 hover:bg-blue-500 hover:text-white sm:w-auto sm:justify-between sm:gap-3 sm:rounded-[1.5rem] sm:px-8 sm:py-4"
            >
              <span className="whitespace-nowrap">EXPLORE CASE STUDY</span>
              <FaArrowRight className="-rotate-45 shrink-0 transition-transform duration-500 group-hover/btn:rotate-0" />
            </Link>

            <div className="relative hidden text-center sm:block sm:text-right">
              <span className="select-none font-black text-5xl italic text-white/5 transition-colors duration-700 group-hover:text-blue-400/15 sm:text-7xl">
                0{project.id || 1}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/15 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-sky-500/15 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
    </motion.div>
  );
};

export default ProjectCard;
