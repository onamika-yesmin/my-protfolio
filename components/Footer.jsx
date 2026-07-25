import { useEffect, useState, useRef, useContext } from "react";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiHeart, FiArrowUp, FiSend } from "react-icons/fi";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { NavigateContext } from "./NavigateProvider";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showTopButton, setShowTopButton] = useState(false);
  const footerRef = useRef(null);

  // Get refs and scroll function from context to match Navbar behavior
  const {
    scrollToSection,
    homeRef,
    aboutRef,
    skillsRef,
    projectsRef,
    contactRef
  } = useContext(NavigateContext);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let tween;
    if (footerRef.current) {
      tween = gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
          }
        }
      );
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  const scrollToTop = () => {
    gsap.to(window, { duration: 1, scrollTo: 0, ease: "power4.inOut" });
  };

  const quickLinks = [
    { label: "Home", ref: homeRef },
    { label: "About", ref: aboutRef },
    { label: "Skills", ref: skillsRef },
    { label: "Projects", ref: projectsRef },
  ];

  const socialLinks = [
    { icon: <FiGithub />, href: "https://github.com/onamikaonu086-boop", color: "hover:text-white hover:bg-white/10" },
    { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/ Anamika Yesmin /", color: "hover:text-blue-400 hover:bg-blue-400/10" },
    { icon: <FaFacebook />, href: "https://www.facebook.com/anamika. .en", color: "hover:text-sky-300 hover:bg-sky-400/10" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/onamika_onu_en/", color: "hover:text-pink-400 hover:bg-pink-500/10" },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative bg-slate-950 border-t border-white/5 pt-20 pb-10 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl min-w-0 px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Identity */}
          <div className="space-y-6 transition-transform duration-500 hover:-translate-y-1">
            <div className="flex items-center gap-3">
              <Link href="/" className="group/logo inline-block max-w-[min(200px,55vw)]">
                <img src="/assets/anamika-logo.png" alt="Logo" className="z-10 h-8 w-auto object-contain transition-transform duration-500 group-hover/logo:scale-110 sm:h-10" />
              </Link>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Crafting high-performance digital experiences with precision and passion. Specializing in modern web technologies to build the future of the web.
            </p>
          </div>

          {/* Dynamic Navigation */}
          <div className="space-y-6 p-4 -m-4 rounded-3xl border border-transparent transition-all duration-500 hover:bg-white/[0.03] hover:border-white/10">
            <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] text-blue-500/80">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.ref)}
                    className="text-slate-400 hover:text-white text-sm transition-all flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-blue-500 group-hover:w-4 transition-all duration-300"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Presence */}
          <div className="space-y-6 p-4 -m-4 rounded-3xl border border-transparent transition-all duration-500 hover:bg-white/[0.03] hover:border-white/10">
            <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] text-blue-500/80">Connect</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-base text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:rotate-3 sm:h-11 sm:w-11 sm:text-lg ${social.color}`}
                >
                  <span className="flex items-center justify-center [&>svg]:h-[1.1em] [&>svg]:w-[1.1em]">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="space-y-6 p-4 -m-4 rounded-3xl border border-transparent transition-all duration-500 hover:bg-white/[0.03] hover:border-white/10">
            <h4 className="text-white text-xs font-bold uppercase tracking-[0.2em] text-blue-500/80">Project Inquiry</h4>
            <button
              onClick={() => scrollToSection(contactRef)}
              className="w-full flex items-center justify-between p-4 bg-blue-600/10 border border-blue-600/20 rounded-2xl hover:bg-blue-600 hover:border-blue-600 transition-all duration-500 group hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/25"
            >
              <div className="text-left">
                <p className="text-white font-bold text-sm">Start a Conversation</p>
                <p className="text-blue-400 text-[10px] uppercase group-hover:text-blue-100 transition-colors">Available for hire</p>
              </div>
              <FiSend className="shrink-0 text-lg text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:text-xl" />
            </button>
          </div>
        </div>

        {/* Copyright Area */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs tracking-wide">
            © {currentYear} <span className="text-white font-medium"> Anamika Yesmin    </span>. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-xs uppercase tracking-widest">
            <span>Built with</span>
            <FiHeart className="h-3.5 w-3.5 shrink-0 animate-pulse fill-blue-500 text-blue-500 sm:h-4 sm:w-4" />
            <span>in Bangladesh</span>
          </div>
        </div>
      </div>

      {/* Modern Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[100] flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900 text-white shadow-2xl transition-all duration-500 sm:bottom-[max(2rem,env(safe-area-inset-bottom))] sm:right-6 sm:h-14 sm:w-14 md:right-8 ${showTopButton ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0"
          }`}
      >
        <div className="absolute inset-0 translate-y-full bg-blue-600 transition-transform duration-500 group-hover:translate-y-0"></div>
        <FiArrowUp className="relative z-10 text-lg transition-transform duration-300 group-hover:scale-110 sm:text-xl" />
      </button>
    </footer>
  );
};

export default Footer;