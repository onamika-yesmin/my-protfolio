import { useEffect, useState, useCallback } from "react";

const MIN_VISIBLE_MS = 1800;
const FADE_MS = 700;

/**
 * Full-screen intro overlay — progress bar, brand, then slide away.
 * Avoids setting body overflow (breaks iOS / mobile scroll if not fully cleared).
 * Uses touch-none + overscroll-none on the overlay to block background scroll.
 */
export default function Preloader() {
  const [phase, setPhase] = useState("loading"); // loading | exit | done
  const [progress, setProgress] = useState(0);

  const finish = useCallback(() => {
    setProgress(100);
    setTimeout(() => setPhase("exit"), 120);
    setTimeout(() => setPhase("done"), FADE_MS + 120);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      setPhase("done");
      return;
    }

    const start = performance.now();
    let raf;
    let interval;
    let loadTimer;
    const failsafe = setTimeout(() => {
      clearInterval(interval);
      cancelAnimationFrame(raf);
      if (loadTimer) clearTimeout(loadTimer);
      window.removeEventListener("load", onLoad);
      finish();
    }, 8000);

    const tick = () => {
      const elapsed = performance.now() - start;
      const fake = Math.min(92, (elapsed / MIN_VISIBLE_MS) * 92);
      setProgress((p) => Math.max(p, fake));
    };

    interval = setInterval(tick, 80);
    raf = requestAnimationFrame(tick);

    const onLoad = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      loadTimer = setTimeout(() => {
        clearInterval(interval);
        cancelAnimationFrame(raf);
        finish();
      }, wait);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(raf);
      clearTimeout(failsafe);
      if (loadTimer) clearTimeout(loadTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [finish]);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader-root fixed inset-0 z-[99999] flex touch-none flex-col items-center justify-center overscroll-none bg-slate-950 text-white transition-transform duration-700 ease-in-out ${
        phase === "exit" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-hidden={phase === "exit"}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 max-h-[28rem] max-w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px] md:h-96 md:w-96" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[80px]" />
      </div>

      <div
        className={`relative z-10 flex flex-col items-center px-6 transition-opacity duration-500 ease-out ${
          phase === "exit" ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src="/assets/anamika-logo.png"
          alt=""
          className="mb-8 h-10 w-auto object-contain opacity-90 md:h-12"
          width={160}
          height={48}
        />
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.45em] text-blue-400/90">
          Loading experience
        </p>
        <h1 className="mb-10 text-center text-2xl font-black uppercase tracking-tight text-white md:text-4xl">
          Anamika{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">    </span>
        </h1>

        <div className="relative h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10 sm:max-w-sm md:max-w-md">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 font-mono text-xs tabular-nums text-slate-400">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
