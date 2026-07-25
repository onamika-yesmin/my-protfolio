import { useState, useContext, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowUpRight, FiHome, FiUser, FiCode, FiMail, FiBookOpen } from "react-icons/fi";
import { FaCode } from "react-icons/fa";
import { NavigateContext } from "./NavigateProvider";
import gsap from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const { scrollToSection, homeRef, aboutRef, skillsRef, educationRef, projectsRef, contactRef } = useContext(NavigateContext);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const navLinks = useMemo(() => [
    { label: "Home", ref: homeRef, icon: <FiHome /> },
    { label: "About", ref: aboutRef, icon: <FiUser /> },
    { label: "Skills", ref: skillsRef, icon: <FaCode /> },
    { label: "Education", ref: educationRef, icon: <FiBookOpen /> },
    { label: "Projects", ref: projectsRef, icon: <FiCode /> },
    { label: "Contact", ref: contactRef, icon: <FiMail /> }
  ], [homeRef, aboutRef, skillsRef, educationRef, projectsRef, contactRef]);

  // Optimized GSAP Entrance Animation
  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
    }
  }, []);

  // Optimized Intersection Observer for Active State
  useEffect(() => {
    const observerOptions = { threshold: 0.5, rootMargin: '-20% 0px -20% 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionLabel = navLinks.find(link => link.ref.current === entry.target)?.label;
          if (sectionLabel && sectionLabel !== activeSection) {
            setActiveSection(sectionLabel);
          }
        }
      });
    }, observerOptions);

    const refs = [homeRef, aboutRef, skillsRef, educationRef, projectsRef, contactRef];
    refs.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [homeRef, aboutRef, skillsRef, educationRef, projectsRef, contactRef, activeSection, navLinks]);

  const handleNavClick = (ref, label) => {
    scrollToSection(ref);
    setActiveSection(label);
    setIsOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-[100] border-b border-white/5 bg-slate-950/60 backdrop-blur-2xl transition-[box-shadow,background-color] duration-500 hover:bg-slate-950/75 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="mx-auto max-w-7xl min-w-0 px-3 sm:px-6 lg:px-12">
        <div className="flex h-16 min-w-0 items-center justify-between sm:h-20">

          {/* Logo Section */}
          <Link href="/" className="relative group min-w-0 shrink cursor-pointer block transition-transform duration-300 hover:scale-[1.02]">
            {/* Subtle glow behind logo (ঐচ্ছিক, চাইলে এই div ডিলিট করে দিতে পারেন) */}
            <div className="absolute inset-0 bg-blue-500/10 blur-2xl group-hover:bg-blue-500/30 transition-all duration-700"></div>

            <div className="relative flex h-9 items-center sm:h-10">
              <img
                src="/assets/anamika-logo.png"
                alt="Anamika"
                className="h-7 w-auto max-h-8 object-contain sm:h-8"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <div className="flex items-center gap-0.5 rounded-full border border-white/5 bg-white/5 p-1 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.08] sm:gap-1 sm:p-1.5">
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.ref, link.label)}
                  className={`relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-2 text-[10px] font-semibold uppercase tracking-wider transition-all duration-500 group active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-xs md:px-5 hover:scale-[1.03] ${activeSection === link.label ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                >
                  <span className={`inline-flex shrink-0 text-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-base ${activeSection === link.label ? "text-blue-400" : ""}`}>
                    {link.icon}
                  </span>
                  <span className="hidden sm:inline">{link.label}</span>

                  {/* Active Indicator Background */}
                  {activeSection === link.label && (
                    <span className="absolute inset-0 bg-white/10 rounded-full -z-10" />
                  )}
                </button>
              ))}
            </div>

            <div className="h-6 sm:h-8 w-[1px] bg-white/10 mx-2 sm:mx-4"></div>

            {/* Hire Me Button */}
            <button
              onClick={() => handleNavClick(contactRef, "Contact")}
              className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 hover:bg-white text-white hover:text-slate-900 rounded-full text-xs font-bold uppercase tracking-tighter transition-all duration-500 shadow-xl shadow-blue-600/20 hover:scale-105 hover:shadow-blue-500/40 active:scale-100"
            >
              <span className="hidden sm:inline">Hire Me</span>
              <span className="sm:hidden">Work</span>
              <FiArrowUpRight className="text-base sm:text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-2xl bg-white/5 text-white text-xl sm:text-2xl border border-white/10 hover:bg-blue-600 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/30 active:scale-95 transition-all"
          >
            {isOpen ? <HiX className="text-xl sm:text-2xl" /> : <HiMenuAlt3 className="text-xl sm:text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-6 sm:pb-10 pt-4 border-t border-white/5">
            <div className="grid grid-cols-1 gap-2">
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.ref, link.label)}
                  className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] ${activeSection === link.label ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <span className="text-xl sm:text-2xl">{link.icon}</span>
                  <span className="text-base sm:text-lg font-medium">{link.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
