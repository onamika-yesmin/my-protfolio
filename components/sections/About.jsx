import { useEffect, useRef, useContext } from "react";
import { 
  FaMusic, FaCoffee, FaGraduationCap 
} from "react-icons/fa";
import { 
  FiBookOpen, FiPhone, FiMapPin, FiGlobe, FiCompass
} from "react-icons/fi";
import { NavigateContext } from "../NavigateProvider";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { aboutRef } = useContext(NavigateContext);
  const sectionRef = useScrollAnimation({
    duration: 0.8,
    ease: "power2.out",
  });
  const bubblesRef = useRef([]);

  useEffect(() => {
    // Sync the section ref with aboutRef from context
    if (sectionRef.current && aboutRef) {
      aboutRef.current = sectionRef.current;
    }
  }, [sectionRef, aboutRef]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Bubble/Particle Floating Animation
      bubblesRef.current.forEach((bubble, index) => {
        gsap.to(bubble, {
          y: "random(-80, 80)",
          x: "random(-40, 40)",
          duration: `random(3, 5)`,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.1,
        });
      });

      // 2. Mouse Avoidance Logic
      const handleMouseMove = (e) => {
        if (!sectionRef.current) return;
        const { clientX, clientY } = e;
        const rect = sectionRef.current.getBoundingClientRect();
        const mouseX = clientX - rect.left;
        const mouseY = clientY - rect.top;

        gsap.to(".spotlight-glow", {
          "--x": `${mouseX}px`,
          "--y": `${mouseY}px`,
          duration: 0.6,
        });

        bubblesRef.current.forEach((bubble) => {
          const bRect = bubble.getBoundingClientRect();
          const bX = bRect.left + bRect.width / 2 - rect.left;
          const bY = bRect.top + bRect.height / 2 - rect.top;

          const dx = mouseX - bX;
          const dy = mouseY - bY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            const angle = Math.atan2(dy, dx);
            const pushX = -Math.cos(angle) * 50;
            const pushY = -Math.sin(angle) * 50;
            gsap.to(bubble, { x: pushX, y: pushY, duration: 0.8, ease: "power2.out" });
          } else {
            gsap.to(bubble, { x: 0, y: 0, duration: 1.5, ease: "elastic.out(1, 0.3)" });
          }
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  const infoItems = [
    { label: "Name", value: " Anamika Yesmin    ", icon: <FiGlobe /> },
    { label: "Education", value: "English Lit. (Final Year)", icon: <FaGraduationCap /> },
    { label: "Phone", value: "+880 1637-952407", icon: <FiPhone />, link: "tel:+8801637952407" },
    { label: "Address", value: "Rajshahi, Bangladesh", icon: <FiMapPin /> }
  ];

  const interests = [
    { label: "Reading", icon: <FiBookOpen /> },
    { label: "Coffee", icon: <FaCoffee /> },
    { label: "Explore", icon: <FiCompass /> },
    { label: "Music", icon: <FaMusic /> }
  ];

  return (
    <section 
      ref={aboutRef} 
      className="relative overflow-x-hidden py-24 md:py-40"
    >
      {/* Animated Bubbles Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            ref={(el) => (bubblesRef.current[i] = el)}
            className="absolute rounded-full border border-white/5"
            style={{
              width: `${Math.random() * 80 + 30}px`,
              height: `${Math.random() * 80 + 30}px`,
              background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 80%)",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backdropFilter: "blur(2px)"
            }}
          />
        ))}
      </div>

      {/* Spotlight Effect */}
      <div 
        className="spotlight-glow absolute inset-0 pointer-events-none opacity-20 hidden md:block"
        style={{ background: "radial-gradient(600px circle at var(--x) var(--y), rgba(59, 130, 246, 0.15), transparent 40%)" }}
      />

      <div 
        ref={sectionRef}
        className="about-container relative z-10 mx-auto min-w-0 max-w-7xl px-4 sm:px-6"
      >
        
        {/* TOP SECTION: BIG HEADER */}
        <div className="mb-20 max-w-7xl mx-auto">
          <div className="reveal-up section-eyebrow-row">
            <span className="section-eyebrow-line" />
            <span className="section-eyebrow-label">Who I Am</span>
          </div>
          <h2 className="reveal-up section-display-title">
            Storyteller <br />
            <span className="section-display-title-accent">In Code.</span>
          </h2>
        </div>

        {/* MIDDLE SECTION: THE CORE CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* IMAGE CARD - Left Side */}
          <div className="lg:col-span-5 reveal-up">
            <div className="relative group p-3 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-3xl overflow-hidden shadow-2xl hover-rise">
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5]">
                <img 
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" 
                  alt=" " 
                  src="/assets/anu-29.jpeg" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              </div>
              <div className="mt-6 px-4 pb-4">
                <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest mb-1">Affiliation</p>
                <h4 className="text-white text-xl font-bold uppercase tracking-tight">Programming Hero <span className="text-blue-500">B-13</span></h4>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: BIO & INFO BENTO GRID */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Bio Text */}
            <div className="reveal-up">
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Crafting Narratives <br />
                <span className="text-blue-400 font-serif italic italic underline underline-offset-8 decoration-white/10">Through Logic.</span>
              </h3>
              <p className="text-zinc-400 text-lg md:text-xl leading-relaxed font-light">
                As a student of <span className="text-white font-medium italic font-serif">English Literature</span>, I view coding as another form of language. My goal is to build digital architectures that don&apos;t just function, but tell a story through <span className="text-white font-medium underline decoration-blue-500/30 underline-offset-4">clean UI and robust logic</span>.
              </p>
            </div>

            {/* Information Grid (Bento Style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 reveal-up">
              {infoItems.map((item, i) => (
                <div key={i} className="group p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-blue-500/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10">
                  <div className="mb-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-lg text-blue-400 transition-all group-hover:bg-blue-500 group-hover:text-black sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
                    {item.icon}
                  </div>
                  <p className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.2em] mb-1">{item.label}</p>
                  {item.link ? (
                    <a href={item.link} className="text-zinc-200 text-sm md:text-base font-bold hover:text-blue-400 transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-zinc-200 text-sm md:text-base font-bold truncate">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Interests/Hobbies — 2-col grid on mobile, centered flex wrap on sm+ */}
            <div className="reveal-up pt-12 border-t border-white/10">
              <p className="mb-8 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 sm:mb-10">
                Beyond the screen
              </p>
              <div className="grid grid-cols-2 gap-4 sm:flex  sm:justify-center md:gap-8">
                {interests.map((hobby) => (
                  <div
                    key={hobby.label}
                    className="group flex min-h-[5.5rem] w-full cursor-default flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/5 hover:shadow-lg hover:shadow-blue-500/10 sm:min-h-[6.5rem] sm:min-w-[7.5rem] sm:max-w-[9.5rem] sm:flex-1 sm:basis-[calc(50%-0.5rem)] sm:rounded-3xl sm:px-6 sm:py-6 md:min-h-[7rem] md:min-w-[8.5rem] md:basis-auto"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-xl text-zinc-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500/15 group-hover:text-blue-400 sm:h-12 sm:w-12 sm:text-2xl">
                      {hobby.icon}
                    </div>
                    <span className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 transition-colors group-hover:text-white sm:text-xs sm:tracking-widest">
                      {hobby.label}
                    </span>
                  </div>
                ))}
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
