import { useEffect, useRef, useContext } from "react";
import { NavigateContext } from "../NavigateProvider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiMapPin, FiAward, FiBookOpen, FiStar, FiFeather } from "react-icons/fi";
import { FaUniversity } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const { educationRef } = useContext(NavigateContext);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal-edu", {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={(el) => { sectionRef.current = el; if (educationRef) educationRef.current = el; }}
      className="relative overflow-x-hidden py-20 text-white md:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="reveal-edu mx-auto mb-16 max-w-7xl transition-transform duration-500 hover:translate-x-1 sm:mb-20 md:mb-24">
          <div className="section-eyebrow-row">
            <span className="section-eyebrow-line" />
            <span className="section-eyebrow-label">Academic Chronicle</span>
          </div>
          <h2 className="section-display-title mb-6">
            Educational <br />
            <span className="section-display-title-accent">Heritage.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Detailed Content - Left (8 Cols) */}
          <div className="lg:col-span-8 space-y-10 reveal-edu">
            <div className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.01] p-6 backdrop-blur-sm transition-all duration-700 hover:border-blue-500/20 hover-rise sm:rounded-[2.5rem] sm:p-8 md:rounded-[3rem] md:p-10 lg:p-14">
              
              {/* Achievement Badge */}
              <div className="flex items-center gap-2 mb-8 text-blue-400 font-mono text-[10px] uppercase tracking-widest bg-blue-500/5 w-fit px-4 py-2 rounded-full border border-blue-500/10">
                <FiStar className="h-3.5 w-3.5 shrink-0 animate-spin-slow sm:h-4 sm:w-4" /> Distinguished Academic Record
              </div>

              <h3 className="mb-6 text-2xl font-bold leading-tight sm:mb-8 sm:text-3xl md:text-5xl">
                Bachelor of Arts in <br />
                <span className="text-blue-400">English Literature & Linguistics</span>
              </h3>

              <div className="space-y-4 text-sm font-light leading-relaxed text-zinc-400 sm:space-y-6 sm:text-base md:text-lg">
                <p>
                  Currently in the <span className="text-white font-medium italic">Final Year</span> of my undergraduate studies at <span className="text-white font-semibold underline decoration-blue-500/30 underline-offset-8">Rajshahi College</span>, an institution that stands as a beacon of higher education in Bangladesh. Established on J ary 4, 1873, it is the third oldest college in the nation, carrying a legacy of intellectual brilliance and cultural transformation for over 150 years.
                </p>
                <p>
                  My academic focus is dedicated to the critical exploration of <span className="text-zinc-200">British, American, and Continental Literature</span>, alongside a deep dive into the technicalities of <span className="text-zinc-200">Theoretical Linguistics</span>. I have spent my years here deciphering complex literary movements—from the Romanticism of the 19th century to the Post-Modernist discourses of the contemporary era.
                </p>
                <p>
                  Beyond the texts, my education has cultivated a sharp analytical mind, capable of bridging the gap between historical context and modern societal narratives. As part of a department known for its rigorous standards, I have developed advanced competencies in <span className="text-blue-400">Phonetics</span>, <span className="text-blue-400">Syntax</span>, and <span className="text-blue-400">Comparative Literary Theory</span>.
                </p>
              </div>

              {/* Skill Matrix Tags */}
              <div className="mt-12 pt-10 border-t border-white/5 flex flex-wrap gap-3">
                {['Shakespearean Drama', 'Victorian Poetry', 'Literary Criticism', 'Sociolinguistics', 'Modern Rhetoric', 'Creative Writing'].map(tag => (
                  <span key={tag} className="px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300 cursor-default hover:-translate-y-1 hover:scale-[1.02]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Sidebar - Right (4 Cols) */}
          <div className="lg:col-span-4 space-y-8 reveal-edu">
            <div className="group rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.05] to-transparent p-6 transition-all duration-500 hover:-translate-y-1 hover:border-blue-500/25 hover:shadow-xl hover:shadow-blue-900/20 sm:rounded-[3rem] sm:p-8 md:p-10">
              <div className="mb-8 flex flex-wrap items-center gap-4 sm:mb-10 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-2xl shadow-blue-600/30 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110 sm:h-16 sm:w-16 sm:rounded-[1.5rem]">
                  <FaUniversity className="h-5 w-5 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h4 className="text-xl font-bold leading-tight">Rajshahi <br /> College</h4>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-blue-400 sm:h-10 sm:w-10 sm:rounded-xl"><FiMapPin className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" /></div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Administrative Location</p>
                    <p className="text-sm text-zinc-200">Saheb Bazar Rd, Rajshahi 6100, Bangladesh</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-blue-400 sm:h-10 sm:w-10 sm:rounded-xl"><FiAward className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" /></div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">National Recognition</p>
                    <p className="text-sm text-zinc-200">Consistently Ranked #1 under National University</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-blue-400 sm:h-10 sm:w-10 sm:rounded-xl"><FiBookOpen className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]" /></div>
                  <div>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Research Focus</p>
                    <p className="text-sm text-zinc-200 italic font-serif">English Literary Discourse & Phonology</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10 italic text-zinc-500 text-xs font-serif leading-relaxed transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/10">
                &quot;Towards the journey of higher education in Bangladesh, Rajshahi College is one of the pathfinders and a distinctive institution.&quot;
              </div>
            </div>

            {/* Student Identity Card */}
            <div className="flex flex-wrap items-center gap-5 rounded-[2rem] border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/35 hover:bg-white/[0.05] hover:shadow-lg sm:gap-5 sm:rounded-[2.5rem] sm:p-8">
               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-blue-400 sm:h-12 sm:w-12">
                  <FiFeather className="h-4 w-4 sm:h-5 sm:w-5" />
               </div>
               <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Scholar</p>
                  <p className="text-white font-bold tracking-tight"> Anamika Yesmin    </p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
