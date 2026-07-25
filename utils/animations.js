// Unified Animation Configurations
export const animationConfig = {
    // Timing Configurations
    timing: {
        fast: 0.3,
        normal: 0.6,
        slow: 1,
        verySlow: 1.5,
    },

    // Easing Functions
    easing: {
        smooth: "power2.inOut",
        smoothOut: "power2.out",
        smoothIn: "power2.in",
        elastic: "elastic.out(1, 0.5)",
        expo: "expo.out",
    },

    // Framer Motion Variants
    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.6 },
    },

    slideUp: {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
    },

    slideDown: {
        initial: { opacity: 0, y: -50 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
    },

    slideLeft: {
        initial: { opacity: 0, x: -50 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.6 },
    },

    slideRight: {
        initial: { opacity: 0, x: 50 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.6 },
    },

    scaleUp: {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.6 },
    },

    // Container Variants for Stagger
    containerStagger: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    },

    itemStagger: {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    },

    // Hover Effects
    hoverScale: {
        whileHover: { scale: 1.05 },
        transition: { duration: 0.3 },
    },

    hoverLift: {
        whileHover: { y: -5 },
        transition: { duration: 0.3 },
    },

    // GSAP Scroll Trigger Configurations
    scrollTriggerConfig: {
        start: "top 85%",
        markers: false,
    },
};

// Scroll-triggered animation sequences (GSAP)
export const createScrollReveal = (targets, options = {}) => {
    return {
        scrollTrigger: {
            trigger: options.trigger || targets,
            start: options.start || "top 85%",
            markers: false,
        },
        y: options.y || 60,
        opacity: options.opacity !== undefined ? options.opacity : 0,
        stagger: options.stagger || 0.1,
        duration: options.duration || 0.8,
        ease: options.ease || "power2.out",
    };
};

// Floating animation
export const floatingAnimation = {
    y: -15,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
};

// Pulse animation
export const pulseAnimation = {
    scale: [1, 1.05, 1],
    opacity: [0.8, 1, 0.8],
    transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
    },
};