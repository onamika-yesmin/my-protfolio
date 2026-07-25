import React, { useEffect, useRef, useContext } from "react";
import { FiGithub, FiLinkedin, FiArrowUpRight, FiMousePointer } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { animationConfig } from "../utils/animations";
import { NavigateContext } from "./NavigateProvider";

// GSAP Plugin Register
if (typeof window !== "undefined") {
  gsap.registerPlugin(TextPlugin);
}

const BANNER_SOCIAL = [
  { Icon: FiGithub, href: "https://github.com/onamika-yesmin", label: "GitHub" },
  { Icon: FiLinkedin, href: "https://www.linkedin.com/in/anamika-yesmin/", label: "LinkedIn" },
  { Icon: FaInstagram, href: "https://www.instagram.com/onamika_onu_en/", label: "Instagram" },
];

const TYPEWRITER_PHRASES = [
  "premium Full-stack Developer",
  "React & Next.js enthusiast",
  "UI-first problem solver",
  "English Lit. scholar who codes",
  "building fast, accessible web apps",
];

const Banner = () => {
  const containerRef = useRef(null);
  const typewriterRef = useRef(null);
  const { homeRef } = useContext(NavigateContext);

  const setSectionRef = (el) => {
    containerRef.current = el;
    if (homeRef) homeRef.current = el;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: animationConfig.easing.expo } });

      tl.fromTo(".bg-line", { scaleX: 0 }, { scaleX: 1, duration: 1.5, stagger: 0.2 })
        .fromTo(".reveal-up", { y: 150, skewY: 7 }, { y: 0, skewY: 0, duration: animationConfig.timing.slow, stagger: 0.1 }, "-=1")
        .fromTo(".fade-in", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: animationConfig.timing.normal, stagger: 0.2 }, "-=0.8")
        .fromTo(".hero-visual", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: animationConfig.timing.verySlow, ease: animationConfig.easing.elastic }, "-=1.2");

      // Typewriter: cycle through phrases about you
      const tw = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });
      tw.addLabel("start", 2);
      TYPEWRITER_PHRASES.forEach((phrase, i) => {
        const at = i === 0 ? "start" : undefined;
        tw.to(
          typewriterRef.current,
          { duration: animationConfig.timing.verySlow * 0.55, text: phrase },
          at
        );
        tw.to(typewriterRef.current, { duration: 0.35, text: "" }, "+=1.1");
      });

      gsap.to(".floating-element", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={setSectionRef} className="flex min-h-screen min-w-0 items-center overflow-x-hidden overflow-y-visible bg-transparent text-white">

      <div className="relative z-10 mx-auto w-full min-w-0 max-w-7xl px-4 pt-24 sm:px-5 sm:pt-10 md:pt-[60px] lg:pt-[80px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          <div className="w-full lg:w-[60%] text-center lg:text-left">
            <div className="fade-in mb-6 inline-flex items-center gap-3 border border-blue-500/30 bg-blue-500/10 backdrop-blur-xl px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all duration-500 hover:scale-[1.03] hover:border-blue-400/50 hover:shadow-[0_0_28px_rgba(59,130,246,0.35)] cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="uppercase tracking-[0.3em] text-[8px] md:text-[10px] font-bold text-blue-200">Premium Digital Experience</span>
            </div>

            <div className="space-y-1 md:space-y-2 mb-6 md:mb-8 floating-element">
              <div className="overflow-hidden">
                <h1 className="reveal-up break-words text-[clamp(1.75rem,8vw,6.25rem)] font-black uppercase leading-[1] tracking-tighter sm:text-6xl md:text-7xl md:leading-[0.9] lg:text-[100px]">
                  Elevating <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-100 to-blue-600 italic font-serif normal-case drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">Brands</span>
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="reveal-up break-words text-[clamp(1.75rem,8vw,6.25rem)] font-black uppercase leading-[1] tracking-tighter sm:text-6xl md:text-7xl md:leading-[0.9] lg:text-[100px]">Through Code.</h1>
              </div>
            </div>

            {/* Typewriter Effect এখানে সেট করা হয়েছে */}
            <p className="fade-in mx-auto mb-8 min-h-[4.5rem] max-w-xl border-l-2 border-blue-500/50 pl-3 text-sm leading-relaxed text-slate-300 shadow-inner sm:pl-4 md:mb-12 md:min-h-[3.5rem] md:pl-6 md:text-lg lg:mx-0 lg:text-xl">
              I am <span className="text-white font-bold"> Anamika Yesmin    </span>, a <span ref={typewriterRef} className="text-blue-400 font-mono"></span>
              <span className="animate-pulse text-blue-400 ml-1">|</span>
            </p>

            <div className="fade-in flex flex-wrap gap-4 md:gap-6 items-center justify-center lg:justify-start">
              <button className="group relative px-6 md:px-10 py-3 md:py-5 rounded-xl md:rounded-2xl bg-blue-600 text-white text-sm md:text-base font-black overflow-hidden transition-all hover:scale-105 shadow-[0_0_30px_rgba(37,99,235,0.5)]">
                <span className="relative z-10 flex items-center gap-2">Start Project <FiArrowUpRight className="text-xl md:text-2xl" /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <div className="flex gap-3 md:gap-4">
                {BANNER_SOCIAL.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-lg transition-all duration-300 group hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 sm:h-11 sm:w-11 md:h-14 md:w-14 md:rounded-2xl"
                  >
                    <Icon className="text-[15px] transition-transform group-hover:scale-110 sm:text-base md:text-xl md:group-hover:scale-125" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-visual w-full lg:w-[40%] flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="floating-element relative flex w-full max-w-[300px] md:max-w-[350px] lg:max-w-[400px] flex-col aspect-[4/5] rounded-[30px] md:rounded-[50px] border border-blue-500/20 bg-slate-900/50 backdrop-blur-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(59,130,246,0.15)] ring-1 ring-white/10 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-blue-400/45 hover:shadow-[0_25px_70px_rgba(59,130,246,0.28)] hover:ring-blue-400/20 overflow-hidden">
              {/* Tint sits behind all content so the card does not look like two stacked boxes */}
              <div
                className="pointer-events-none absolute inset-0 z-0 rounded-[30px] md:rounded-[50px] bg-gradient-to-b from-blue-600/12 via-transparent to-cyan-500/5"
                aria-hidden
              />
              <div className="relative z-10 flex flex-1 flex-col items-center justify-center w-full min-h-0">
                <div className="relative mb-6 md:mb-10">
                  <div className="absolute -inset-4 bg-blue-500/20 blur-2xl rounded-full animate-pulse pointer-events-none" />
                  <div className="relative w-32 h-32 md:w-48 md:h-48 lg:w-60 lg:h-60 rounded-full border-4 border-blue-500/30 p-1.5 md:p-2 overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                    <img src="/assets/anu-29.jpeg" alt="Anamika yesmin " className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div className="absolute -inset-6 border border-dashed border-blue-400/30 rounded-full animate-spin-slow pointer-events-none" />
                </div>
                <div className="text-center relative z-10 px-1">
                  <h3 className="text-xl md:text-3xl font-black tracking-tight text-white mb-2 md:mb-4 drop-shadow-md uppercase [word-spacing:5px]">ANAMIKA ANU</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {["React", "Node.js", "GSAP"].map((s) => (
                      <span
                        key={s}
                        className="px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-blue-300 shadow-sm transition-all duration-300 hover:scale-110 hover:border-cyan-400/60 hover:bg-blue-500/35 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)] cursor-default"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative z-20 mt-auto w-full shrink-0 pt-4">
                <div className="mx-auto w-[85%] px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-blue-600/15 border border-blue-500/35 backdrop-blur-md flex items-center justify-between shadow-[0_10px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-600/25 hover:shadow-[0_12px_28px_rgba(59,130,246,0.25)]">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white">Online for Hire</span>
                  </div>
                  <FiMousePointer className="text-blue-400 text-sm md:text-lg animate-bounce shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;