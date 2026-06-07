import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

export default function HeroSection() {
  const [stage, setStage] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "35%"]
  );

  const parallaxY = useSpring(rawY, {
    stiffness: 60,
    damping: 20,
  });

  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    [0.55, 0.92]
  );

  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "25%"]
  );

  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    [1, 0]
  );

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 600),
      setTimeout(() => setStage(2), 1400),
      setTimeout(() => setStage(3), 2100),
      setTimeout(() => setStage(4), 3800),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 w-full h-[130%] -top-[15%]"
        style={{
          y: parallaxY,
          background:
            "radial-gradient(circle at center, rgba(139,0,0,0.25) 0%, rgba(0,0,0,1) 70%)",
        }}
      />

      {/* Dynamic Overlay */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* Red Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,0,0,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Scan Line Effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 4px)",
        }}
      />

      {/* Animation Overlay */}
      <AnimatePresence>
        {/* Stage 0–1: Reticle */}
        {stage >= 1 && stage < 3 && (
          <motion.div
            key="reticle"
            className="absolute z-30 flex items-center justify-center"
            initial={{ opacity: 0, scale: 1.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 3 }}
            transition={{ duration: 0.4 }}
          >
            <div className="relative w-36 h-36">
              <div className="absolute inset-0 border-2 border-red-600 rounded-full animate-ping opacity-40" />

              <div className="absolute inset-0 border-2 border-red-500 rounded-full" />

              <div className="absolute top-1/2 left-0 w-full h-px bg-red-600/70" />

              <div className="absolute top-0 left-1/2 h-full w-px bg-red-600/70" />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_12px_rgba(220,38,38,1)]" />
            </div>
          </motion.div>
        )}

        {/* Stage 2: Dart */}
        {stage === 2 && (
          <motion.div
            key="dart"
            className="absolute z-40 top-1/2"
            initial={{
              x: "60vw",
              y: "-50%",
              rotate: -5,
            }}
            animate={{
              x: "-10px",
              y: "-50%",
              rotate: 0,
            }}
            transition={{
              duration: 0.45,
              ease: [0.25, 0, 0.1, 1],
            }}
          >
            <div className="relative flex items-center">
              <div className="w-48 h-[3px] bg-gradient-to-l from-yellow-400 via-yellow-300 to-transparent shadow-[0_0_12px_#c9a84c]" />

              <div className="w-5 h-5 bg-yellow-400 rounded-sm rotate-45 shadow-[0_0_20px_#c9a84c] -ml-2" />
            </div>
          </motion.div>
        )}

        {/* Stage 3: Impact */}
        {stage === 3 && (
          <motion.div
            key="impact"
            className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
          >
            {/* White Flash */}
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />

            {/* Rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute w-8 h-8 border-[3px] border-red-500 rounded-full"
                initial={{
                  scale: 1,
                  opacity: 1,
                }}
                animate={{
                  scale: 18 + ring * 8,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.8 + ring * 0.15,
                  delay: ring * 0.07,
                  ease: "easeOut",
                }}
              />
            ))}

            {/* Screen Shake */}
            <motion.div
              className="absolute inset-0"
              animate={{
                x: [0, -8, 8, -5, 5, 0],
                y: [0, -5, 5, -3, 3, 0],
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        className="relative z-20 text-center flex flex-col items-center px-6 select-none"
        style={{
          y: textY,
          opacity: textOpacity,
        }}
      >
        {stage >= 3 && (
          <>
            {/* Eyebrow */}
            <motion.div
              initial={{
                opacity: 0,
                letterSpacing: "0.5em",
              }}
              animate={{
                opacity: 1,
                letterSpacing: "0.3em",
              }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="text-red-500 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-6 flex items-center gap-4"
            >
              <span className="w-12 h-px bg-red-500" />

              THREE NOT THREE MARKETING AGENCY

              <span className="w-12 h-px bg-red-500" />
            </motion.div>

            {/* TNT 303 */}
            <h1
              className="font-serif leading-none overflow-visible"
              style={{
                fontSize: "clamp(5rem, 18vw, 18rem)",
              }}
            >
              {["T", "N", "T", "\u00A0", "3", "0", "3"].map(
                (char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block text-transparent bg-clip-text"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #ffffff 0%, #e0e0e0 40%, #ffffff 60%, #c0c0c0 100%)",
                      textShadow: "none",
                      filter:
                        "drop-shadow(0 0 40px rgba(204,0,0,0.6))",
                    }}
                    initial={{
                      opacity: 0,
                      x:
                        (i % 2 === 0 ? -1 : 1) *
                        (300 + i * 80),
                      y:
                        (i % 3 === 0 ? -1 : 1) * 200,
                      rotateZ:
                        (i % 2 === 0 ? -1 : 1) * 25,
                      scale: 2.5,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotateZ: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.9,
                      delay: 0.1 + i * 0.06,
                      type: "spring",
                      stiffness: 90,
                      damping: 14,
                    }}
                  >
                    {char}
                  </motion.span>
                )
              )}
            </h1>

            {/* Underline */}
            <motion.div
              className="w-full h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent mb-6 mt-2"
              initial={{
                scaleX: 0,
                opacity: 0,
              }}
              animate={{
                scaleX: 1,
                opacity: 1,
              }}
              transition={{
                duration: 0.6,
                delay: 0.7,
              }}
            />

            {/* Tagline */}
            <motion.p
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 1.0,
              }}
              className="text-white/80 text-lg md:text-2xl font-semibold tracking-widest uppercase mt-2 max-w-2xl"
            >
              Precision Marketing. Maximum Impact.
            </motion.p>
          </>
        )}

        {/* CTA */}
        {stage >= 4 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 mt-12"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              data-testid="button-get-targeted"
              className="group relative px-10 py-4 bg-red-700 text-white font-bold uppercase tracking-[0.2em] text-sm overflow-hidden shadow-[0_0_30px_rgba(204,0,0,0.5)] hover:shadow-[0_0_60px_rgba(204,0,0,0.8)] transition-shadow duration-300"
            >
              <div className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />

              <span className="relative z-10">
                Get Targeted
              </span>
            </motion.a>

            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              data-testid="button-view-arsenal"
              className="group relative px-10 py-4 bg-transparent border-2 border-yellow-500/70 text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm overflow-hidden hover:text-black transition-colors duration-300"
            >
              <div className="absolute inset-0 bg-yellow-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />

              <span className="relative z-10">
                View Arsenal
              </span>
            </motion.a>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll Indicator */}
      {stage >= 4 && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-white/40 text-xs tracking-[0.3em] uppercase">
            Scroll
          </span>

          <motion.div
            className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
            animate={{
              scaleY: [1, 0.4, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      )}
    </section>
  );
}