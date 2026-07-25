import { useEffect, useRef } from "react";
import gsap from "gsap";

const GlobalBackground = () => {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const spotlight = spotlightRef.current;
    const c = canvas.getContext("2d");
    if (!c) return;
    let particles = [];
    
    const resize = () => { 
      canvas.width = window.innerWidth; 
      canvas.height = window.innerHeight; 
    };
    
    class Particle {
      constructor() { 
        this.reset(); 
      }
      
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.2;
      }
      
      update() {
        this.x += this.speedX; 
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0 || this.y > canvas.height || this.y < 0) {
          this.reset();
        }
      }
      
      draw() {
        c.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
        c.beginPath(); 
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2); 
        c.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < 70; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      c.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { 
        p.update(); 
        p.draw(); 
      });
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      if (spotlight) {
        gsap.to(spotlight, { 
          left: clientX, 
          top: clientY, 
          duration: 0.6 
        });
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    
    resize(); 
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 z-0 pointer-events-none" 
        style={{ background: "transparent" }}
      />
      <div 
        ref={spotlightRef}
        className="spotlight fixed w-[600px] h-[600px] rounded-full pointer-events-none z-10 hidden md:block"
        style={{ 
          background: "radial-gradient(600px circle at center, rgba(59, 130, 246, 0.15), transparent 40%)",
          transform: "translate(-50%, -50%)"
        }}
      />
    </>
  );
};

export default GlobalBackground;
