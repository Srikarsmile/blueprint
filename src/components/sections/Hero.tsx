"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [showReel, setShowReel] = useState(false);

  useEffect(() => {
    if (!showReel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowReel(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showReel]);

  // Ambient cursor glow
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const glowX = useSpring(cursorX, { stiffness: 60, damping: 25 });
  const glowY = useSpring(cursorY, { stiffness: 60, damping: 25 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      rafRef.current = null;
    });
  }, [cursorX, cursorY]);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="noise relative min-h-[100svh] flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-background/10 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 pointer-events-none" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 scale-110"
          poster="/images/ai/hero_studio_background.png"
        >
          <source src="https://video.wixstatic.com/video/ee66cf_25f65d503c884410b688cf6275b56bce/1080p/mp4/file.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Cursor ambient glow */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-primary/10 blur-[80px] pointer-events-none z-1 will-change-transform"
          style={{ left: glowX, top: glowY, x: "-50%", y: "-50%" }}
        />
      )}

      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            West Norwood's Premier Studio
          </span>
        </motion.div>

        <motion.h1
          className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-none mb-6 drop-shadow-xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {["Sport.", "Media.", "Culture.", "Community."].map((word) => (
            <motion.span
              key={word}
              className="block md:inline-block md:mr-6 last:mr-0"
              variants={{
                hidden: { opacity: 0, y: 60, rotateX: -20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          We are <strong className="text-foreground font-semibold">Blueprint Plaza LDN</strong> (Charity No: 1214824). A registered charitable media production company blending professional spaces with youth empowerment.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          <MagneticButton className="w-full sm:w-auto">
            <a
              href="#studios"
              className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 focus-visible w-full"
            >
              Explore Studios
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </MagneticButton>
          <MagneticButton className="w-full sm:w-auto">
            <button
              className="group flex items-center justify-center gap-2 bg-transparent border border-white/20 text-foreground px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white/5 transition-all focus-visible backdrop-blur-md w-full"
              aria-label="Play showreel video"
              onClick={() => setShowReel(true)}
            >
              <Play size={16} className="fill-foreground group-hover:scale-110 transition-transform" />
              Watch Showreel
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Showreel overlay */}
      {showReel && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowReel(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video" onClick={e => e.stopPropagation()}>
            <button
              className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm uppercase tracking-wider"
              onClick={() => setShowReel(false)}
            >
              Close ✕
            </button>
            <video
              src="https://video.wixstatic.com/video/ee66cf_25f65d503c884410b688cf6275b56bce/1080p/mp4/file.mp4"
              controls
              autoPlay
              className="w-full h-full rounded-xl"
            />
          </div>
        </div>
      )}

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Scroll</span>
        <motion.div
          className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
