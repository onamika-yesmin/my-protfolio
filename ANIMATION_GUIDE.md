# Animation System Documentation

## 🎨 Overview

Your portfolio website now has a **unified, professional animation system** applied across all sections. The animations create smooth, engaging visual experiences while maintaining performance and accessibility.

---

## 📁 Animation Files Created

### 1. **`utils/animations.js`** - Animation Configuration
Central configuration file with:
- **Timing Presets**: `fast`, `normal`, `slow`, `verySlow`
- **Easing Functions**: `smooth`, `smoothOut`, `elastic`, `expo`
- **Framer Motion Variants**: Pre-built animation patterns
- **Helper Functions**: `createScrollReveal()`, floating animations

### 2. **`hooks/useScrollAnimation.js`** - Scroll Animation Hook
Custom React hook providing:
- **Scroll-triggered reveal animations**
- **Floating animations**
- **Hover animations**
- Auto-configured GSAP context

### 3. **`styles/animations.css`** - Global Animation Styles
Global CSS with:
- **Smooth transitions** for all elements
- **Keyframe animations**: slide, fade, rotate, scale, float, pulse
- **Responsive animations**: reduces motion for accessibility
- **Hover effects** for cards and interactive elements

---

## 🎯 Animation Classes

Apply these CSS classes to your elements for automatic animations:

### Reveal Animations
```jsx
<div className="reveal-up">Slides up from bottom</div>
<div className="fade-in">Fades in smoothly</div>
<div className="rotate-in">Rotates in 3D</div>
<div className="scale-in">Scales up elastically</div>
```

### Continuous Animations
```jsx
<div className="floating-element">Floats up and down</div>
<div className="pulse-animate">Pulses gently</div>
```

---

## 🔧 Using in Components

### Example 1: Banner Component
```jsx
import { animationConfig } from "../utils/animations";
import gsap from "gsap";

const tl = gsap.timeline({ defaults: { ease: animationConfig.easing.expo } });
tl.fromTo(".reveal-up", 
  { y: 150, opacity: 0 }, 
  { y: 0, opacity: 1, duration: animationConfig.timing.slow }
);
```

### Example 2: Section with Scroll Trigger
```jsx
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const MySection = () => {
  const sectionRef = useScrollAnimation({
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.15
  });

  return <section ref={sectionRef}>
    <div className="reveal-up">Animated on scroll</div>
  </section>;
};
```

### Example 3: Framer Motion with Config
```jsx
import { motion } from "framer-motion";
import { animationConfig } from "../utils/animations";

<motion.div
  variants={animationConfig.containerStagger}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {/* Children inherit stagger */}
</motion.div>
```

---

## 📊 Timing Configuration

```javascript
timing: {
  fast: 0.3,      // Quick hover effects
  normal: 0.6,    // Standard animations
  slow: 1,        // Element reveals
  verySlow: 1.5   // Large hero animations
}
```

---

## 🎬 Easing Functions

```javascript
easing: {
  smooth: "power2.inOut",      // Natural motion
  smoothOut: "power2.out",     // Smooth exit
  smoothIn: "power2.in",       // Smooth entry
  elastic: "elastic.out(1, 0.5)", // Bouncy feel
  expo: "expo.out"             // Fast exit
}
```

---

## 🌊 Animation Variants (Framer Motion)

### Slide Animations
```jsx
<motion.div variants={animationConfig.slideUp}>   {/* Slides up */}
<motion.div variants={animationConfig.slideDown}> {/* Slides down */}
<motion.div variants={animationConfig.slideLeft}> {/* Slides left */}
<motion.div variants={animationConfig.slideRight}>{/* Slides right */}
```

### Scale and Fade
```jsx
<motion.div variants={animationConfig.scaleUp}>   {/* Scales up */}
<motion.div variants={animationConfig.fadeIn}>    {/* Fades in */}
```

### Container with Stagger (for lists)
```jsx
<motion.div variants={animationConfig.containerStagger} 
            initial="hidden" whileInView="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={animationConfig.itemStagger}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## 🔄 Applied Sections

### ✅ Banner
- Typewriter effect
- Staggered reveal animations
- Floating hero elements
- Smooth transitions

### ✅ About Section
- Scroll-triggered reveals
- Mouse-tracking spotlight
- Bubble particle effects
- Smooth interactions

### ✅ Skills Section
- Scroll-triggered card reveals
- Marquee animation
- Hover scale effects
- Consistent timing

### ✅ Projects Section
- Staggered grid animations
- Container-based reveal
- Hover effects on cards
- Image overlays with smooth transitions

### ✅ Contact Section
- Staggered contact cards
- Form field smooth focus
- Scroll-triggered reveals
- Button hover animations

---

## 🎨 Customization

### Change Global Timing
Edit `utils/animations.js`:
```javascript
timing: {
  fast: 0.5,      // Slower quick effects
  normal: 0.8,    // Longer standard animations
  slow: 1.2,
  verySlow: 2
}
```

### Add New Animation Class
Add to `styles/animations.css`:
```css
.slide-right {
  animation: slideRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}

@keyframes slideRight {
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
}
```

---

## ⚡ Performance Tips

1. **Use `once: true`** in Framer Motion viewports to prevent re-animation
2. **CSS Animations** are faster than GSAP for simple effects
3. **Stagger Children** for list animations instead of individual tweens
4. **Lazy Load** expensive animations on lower-end devices

---

## ♿ Accessibility

The system includes `@media (prefers-reduced-motion: reduce)` for users who prefer minimal animations. All animations are non-essential and enhance, not obstruct, content.

---

## 🚀 Quick Start for New Sections

```jsx
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { animationConfig } from "../utils/animations";

const NewSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section ref={sectionRef}>
      <div className="reveal-up">Content</div>
      <div className="fade-in">More Content</div>
    </section>
  );
};
```

---

## 📝 Summary

Your portfolio now has:
- ✅ Unified animation system across all sections
- ✅ Smooth scroll-triggered reveals
- ✅ Consistent timing and easing
- ✅ Reusable Framer Motion variants
- ✅ Global CSS animations
- ✅ Accessibility support
- ✅ Easy to extend and customize

Enjoy your smooth, professional animations! 🎉
