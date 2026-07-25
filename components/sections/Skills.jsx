import { useEffect, useRef, useContext } from "react";
import { NavigateContext } from "../NavigateProvider";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaReact, FaNodeJs, FaWordpress, FaCode, FaDocker, FaAws } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, SiExpress, SiFirebase, SiPostgresql, SiRedux, SiGithub, SiVercel, SiFramer } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const { skillsRef } = useContext(NavigateContext);
  const sectionRef = useScrollAnimation({
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.15,
  });
  const marqueeRef = useRef(null);

  useEffect(() => {
    // Sync the section ref with skillsRef from context
    if (sectionRef.current && skillsRef) {
      skillsRef.current = sectionRef.current;
    }
  }, [sectionRef, skillsRef]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Optimized marquee
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 30,
          ease: "none",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  const skillsData = [
    {
      category: "Frontend Dev",
      categoryKey: "frontend",
      desc: "Pixel-perfect interfaces using React & Next.js Ecosystem.",
      color: "from-blue-500 to-cyan-400",
      items: [
        { name: "React", icon: <FaReact />, color: "text-cyan-400" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
        { name: "TS", icon: <SiTypescript />, color: "text-blue-400" },
        { name: "Tailwind", icon: <SiTailwindcss />, color: "text-sky-300" },
        { name: "Framer", icon: <SiFramer />, color: "text-pink-400" }
      ],
      grid: "lg:col-span-8"
    },
    {
      category: "Backend",
      categoryKey: "backend",
      desc: "Robust server logic & scalable DBs.",
      color: "from-blue-600 to-indigo-500",
      items: [
        { name: "Node", icon: <FaNodeJs />, color: "text-green-400" },
        { name: "Express", icon: <SiExpress />, color: "text-zinc-200" },
        { name: "MongoDB", icon: <SiMongodb />, color: "text-emerald-400" }
      ],
      grid: "lg:col-span-4"
    }
  ];

  // Marquee-r jonno sob skill ekshathe merge kora hoyeche
  const marqueeItems = [...skillsData[0].items, ...skillsData[1].items];

  return (
    <section 
      ref={sectionRef}
      className="relative min-w-0 overflow-x-hidden py-24 md:py-44"
    >
      {/* Premium Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-1/4 -left-24 w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-1/4 -right-24 w-[500px] h-[500px] bg-cyan-600/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="reveal-card mx-auto mb-16 max-w-7xl transition-transform duration-500 hover:translate-x-1 sm:mb-20 md:mb-24">
          <div className="section-eyebrow-row">
            <span className="section-eyebrow-line" />
            <span className="section-eyebrow-label">Professional Stack</span>
          </div>
          <h2 className="section-display-title">
            Skill <span className="section-display-title-accent">Matrix.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="mb-16 grid min-w-0 grid-cols-1 gap-6 sm:mb-24 lg:mb-32 lg:grid-cols-12">
          {skillsData.map((category, idx) => (
            <div 
              key={idx} 
              className={`reveal-card group relative min-w-0 rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-2xl transition-all duration-700 hover:border-blue-500/40 hover:bg-white/[0.04] hover-rise sm:rounded-[2.5rem] sm:p-8 md:rounded-[3rem] md:p-10 lg:p-14 ${category.grid}`}
            >
              {/* Inner Gradient Glow on Hover */}
              <div className={`pointer-events-none absolute -inset-px rounded-[2rem] bg-gradient-to-br sm:rounded-[2.5rem] md:rounded-[3rem] ${category.color} opacity-0 transition-opacity duration-700 group-hover:opacity-5`} />

              <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-center gap-3 sm:mb-8 sm:gap-5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:border-blue-500/40 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl ${
                      category.categoryKey === "frontend"
                        ? "text-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.15)]"
                        : "text-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.12)]"
                    }`}
                  >
                    {category.categoryKey === "frontend" ? <FaReact /> : <FaNodeJs />}
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-white sm:text-2xl md:text-3xl">{category.category}</h3>
                </div>
                
                <p className="mb-8 max-w-xl text-sm font-light leading-relaxed text-zinc-500 sm:mb-10 sm:text-base md:mb-12 md:text-lg">
                  {category.desc}
                </p>

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {category.items.map((skill, sIdx) => (
                    <div 
                      key={sIdx} 
                      className="group/badge flex min-w-0 items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-blue-400/30 hover:bg-blue-500/5 hover:shadow-md hover:shadow-blue-500/10 sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-3"
                    >
                      <span className={`${skill.color} shrink-0 text-lg transition-transform group-hover/badge:scale-110 sm:text-2xl`}>
                        {skill.icon}
                      </span>
                      <span className="text-[9px] font-bold uppercase leading-none tracking-widest text-zinc-400 transition-colors group-hover/badge:text-white sm:text-[10px]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- DYNAMIC MARQUEE (FIXED) --- */}
        <div className="relative w-full min-w-0 max-w-full overflow-hidden border-y border-white/5 bg-white/[0.01] py-10 backdrop-blur-sm transition-colors duration-500 hover:bg-white/[0.03] sm:py-14">
          <div className="flex max-w-full overflow-hidden">
            <div ref={marqueeRef} className="flex max-w-none whitespace-nowrap will-change-transform">
              {/* Original Set */}
              {marqueeItems.map((skill, sIdx) => (
                <div key={sIdx} className="group flex shrink-0 cursor-default items-center gap-3 px-4 opacity-20 grayscale transition-all duration-700 hover:opacity-100 hover:grayscale-0 sm:gap-6 sm:px-8">
                  <span className={`${skill.color} text-2xl transition-transform group-hover:scale-110 sm:text-3xl md:text-4xl`}>{skill.icon}</span>
                  <span className="text-xl font-black uppercase tracking-tighter text-white sm:text-2xl md:text-3xl">{skill.name}</span>
                </div>
              ))}
              {/* Duplicate Set for Seamless Loop */}
              {marqueeItems.map((skill, sIdx) => (
                <div key={`dup-${sIdx}`} className="group flex shrink-0 cursor-default items-center gap-3 px-4 opacity-20 grayscale transition-all duration-700 hover:opacity-100 hover:grayscale-0 sm:gap-6 sm:px-8">
                  <span className={`${skill.color} text-2xl transition-transform group-hover:scale-110 sm:text-3xl md:text-4xl`}>{skill.icon}</span>
                  <span className="text-xl font-black uppercase tracking-tighter text-white sm:text-2xl md:text-3xl">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;