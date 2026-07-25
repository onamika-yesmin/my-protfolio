import { createContext, useRef } from "react";

export const NavigateContext = createContext();

export const NavigateProvider = ({ children }) => {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const value = {
    homeRef,
    aboutRef,
    skillsRef,
    educationRef,
    projectsRef,
    contactRef,
    scrollToSection
  };

  return (
    <NavigateContext.Provider value={value} >
      {children}
    </NavigateContext.Provider>
  );
};
