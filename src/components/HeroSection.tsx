import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
const bgSrc = "/tnt303-bg.jpeg";

export default function HeroSection() {
  const [stage, setStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const parallaxY = useSpring(rawY, { stiffness: 60, damping: 20 });
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.6, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 600),
      setTimeout(() => setStage(2), 1400),
      setTimeout(() => setStage(3), 2100),
      setTimeout(() => setStage(4), 3600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Parallax BG */}
      <motion.div className="absolute inset-0 w-full h-[130%] -top-[15%]" style={{ y: parallaxY }}>
        <img src={bgSrc} alt="" className="w-full h-full object-cover object-center" draggable={false} />
      </motion.div>
      <motion.div className="absolute inset-0 bg-black pointer-events-none" style={{ opacity: overlayOpacity }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(139,0,0,0.35) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 4px)" }} />

      {/* Reticle stage */}
      {stage >= 1 && stage < 3 && (
        <motion.div className="absolute z-30 flex items-center justify-center"
          initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <div className="relative w-36 h-36">
            <div className="absolute inset-0 border-2 border-red-600 rounded-full animate-ping opacity-40" />
            <div className="absolute inset-0 border-2 border-red-500 rounded-full" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-red-600/70" />
            <div className="absolute top-0 left-1/2 h-full w-px bg-red-600/70" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_12px_rgba(220,38,38,1)]" />
          </div>
        </motion.div>
      )}

      {/* Dart stage */}
      {stage === 2 && (
        <motion.div className="absolute z-40 top-1/2" initial={{ x: "60vw", y: "-50%" }} animate={{ x: "-10px", y: "-50%" }} transition={{ duration: 0.45, ease: [0.25, 0, 0.1, 1] }}>
          <div className="flex items-center">
            <div className="w-48 h-[3px] bg-gradient-to-l from-yellow-400 via-yellow-300 to-transparent shadow-[0_0_12px_#c9a84c]" />
            <div className="w-5 h-5 bg-yellow-400 rounded-sm rotate-45 shadow-[0_0_20px_#c9a84c] -ml-2" />
          </div>
        </motion.div>
      )}

      {/* Impact stage */}
      {stage === 3 && (
        <motion.div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
          <motion.div className="absolute inset-0 bg-white" initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 0.25 }} />
          {[1, 2, 3].map((r) => (
            <motion.div key={r} className="absolute w-8 h-8 border-[3px] border-red-500 rounded-full"
              initial={{ scale: 1, opacity: 1 }} animate={{ scale: 18 + r * 8, opacity: 0 }}
              transition={{ duration: 0.8 + r * 0.15, delay: r * 0.07, ease: "easeOut" }} />
          ))}
        </motion.div>
      )}

      {/* Main content */}
      <motion.div className="relative z-20 text-center flex flex-col items-center px-6 max-w-5xl mx-auto w-full" style={{ y: textY, opacity: textOpacity }}>
        {stage >= 3 && (
          <>
            {/* Step 1 — TNT 303 brand name */}
            <div className="overflow-hidden mb-3">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-white text-center"
                style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", letterSpacing: "0.08em", textShadow: "0 0 60px rgba(204,0,0,0.5)" }}
              >
                TNT 303
              </motion.div>
            </div>

            {/* Step 2 — red divider line */}
            <motion.div
              className="w-3/4 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent mb-8"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Step 3 — tagline words */}
            <h1 className="font-serif leading-none mb-6 w-full text-center" style={{ fontSize: "clamp(2rem, 5.5vw, 5rem)", letterSpacing: "0.05em" }}>
              {["AIM.", "EXECUTE.", "EXPAND."].map((word, wi) => (
                <div key={wi} className="overflow-hidden inline-block mx-2">
                  <motion.span
                    className="inline-block text-transparent bg-clip-text"
                    style={{ backgroundImage: "linear-gradient(135deg, #ffffff 0%, #e0e0e0 40%, #ffffff 60%, #c0c0c0 100%)" }}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.85 + wi * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {word}
                  </motion.span>
                </div>
              ))}
            </h1>

            {/* Step 4 — subtext */}
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.4 }}
              className="text-white/60 text-sm md:text-lg font-light leading-relaxed max-w-2xl tracking-wide mb-12">
              We replace guesswork with precision analytics. By engineering data-driven digital campaigns, we position your brand exactly where your highest-converting audience is already looking.
            </motion.p>
          </>
        )}

        {stage >= 4 && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5">
            <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              data-testid="button-primary-cta"
              className="group relative px-10 py-4 bg-red-700 text-white font-bold uppercase tracking-[0.2em] text-sm overflow-hidden shadow-[0_0_30px_rgba(204,0,0,0.4)] hover:shadow-[0_0_60px_rgba(204,0,0,0.7)] transition-shadow duration-300">
              <div className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
              <span className="relative z-10">Arm the Campaign. Book a Call.</span>
            </motion.a>
            <motion.a href="#services" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              data-testid="button-secondary-cta"
              className="group relative px-10 py-4 bg-transparent border-2 border-white/60 text-white font-bold uppercase tracking-[0.2em] text-sm overflow-hidden hover:border-white transition-colors duration-300">
              <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
              <span className="relative z-10">Our Arsenal</span>
            </motion.a>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll indicator */}
      {stage >= 4 && (
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <motion.div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
            animate={{ scaleY: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </motion.div>
      )}
    </section>
  );
}
