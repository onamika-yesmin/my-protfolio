import { useEffect, useRef, useContext } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for scroll-triggered animations using GSAP
 * @param {Object} options - Animation configuration
 * @returns {React.Ref} - Ref to attach to the section
 */
export const useScrollAnimation = (options = {}) => {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const ctx = gsap.context(() => {
            // Reveal animation for elements with .reveal-up class
            const scrollDefaults = {
                trigger: ref.current,
                start: options.start || "top 85%",
                markers: false,
                toggleActions: "play none none none",
            };

            gsap.from(ref.current.querySelectorAll(".reveal-up"), {
                scrollTrigger: scrollDefaults,
                y: options.revealY || 60,
                opacity: 0,
                immediateRender: false,
                stagger: options.stagger || 0.1,
                duration: options.duration || 0.8,
                ease: options.ease || "power2.out",
            });

            gsap.from(ref.current.querySelectorAll(".fade-in"), {
                scrollTrigger: scrollDefaults,
                opacity: 0,
                y: options.fadeY || 20,
                immediateRender: false,
                stagger: options.stagger || 0.1,
                duration: options.duration || 0.6,
                ease: options.ease || "power2.out",
            });

            gsap.from(ref.current.querySelectorAll(".rotate-in"), {
                scrollTrigger: scrollDefaults,
                rotationY: 90,
                opacity: 0,
                immediateRender: false,
                stagger: options.stagger || 0.1,
                duration: options.duration || 0.8,
                ease: options.ease || "power2.out",
            });

            gsap.from(ref.current.querySelectorAll(".scale-in"), {
                scrollTrigger: scrollDefaults,
                scale: 0.8,
                opacity: 0,
                immediateRender: false,
                stagger: options.stagger || 0.1,
                duration: options.duration || 0.8,
                ease: options.ease || "back.out",
            });
        }, ref);

        return () => ctx.revert();
    }, [options]);

    return ref;
};

/**
 * Custom hook for floating animation
 * @param {Object} options - Animation configuration
 * @returns {React.Ref} - Ref to attach to the element
 */
export const useFloatingAnimation = (options = {}) => {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const ctx = gsap.context(() => {
            gsap.to(ref.current, {
                y: options.y || -15,
                duration: options.duration || 3,
                repeat: -1,
                yoyo: true,
                ease: options.ease || "sine.inOut",
            });
        }, ref);

        return () => ctx.revert();
    }, [options]);

    return ref;
};

/**
 * Custom hook for hover animations
 * @param {Object} options - Animation configuration
 * @returns {Object} - Object with event handlers
 */
export const useHoverAnimation = (options = {}) => {
    const ref = useRef(null);

    const handleMouseEnter = () => {
        gsap.to(ref.current, {
            scale: options.hoverScale || 1.05,
            duration: options.duration || 0.3,
            ease: options.ease || "power2.out",
        });
    };

    const handleMouseLeave = () => {
        gsap.to(ref.current, {
            scale: 1,
            duration: options.duration || 0.3,
            ease: options.ease || "power2.out",
        });
    };

    return { ref, handleMouseEnter, handleMouseLeave };
};