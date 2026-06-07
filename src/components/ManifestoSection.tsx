import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const bgSrc = "/tnt303-bg.jpeg";

const words = [
  "WE",
  "ARE",
  "NOT",
  "A",
  "MARKETING",
  "AGENCY.",
  "WE",
  "ARE",
  "YOUR",
  "WEAPON.",
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawBgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-20%", "20%"]
  );

  const bgY = useSpring(rawBgY, {
    stiffness: 35,
    damping: 15,
  });

  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.7, 0.8, 0.8, 0.7]
  );

  const { scrollYProgress: textProgress } = useScroll({
    target: sectionRef,
    offset: ["start 60%", "start 0%"],
  });

  const textSpring = useSpring(textProgress, {
    stiffness: 70,
    damping: 20,
  });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-32"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 w-full h-[140%] -top-[20%] pointer-events-none"
        style={{ y: bgY }}
      >
        <img
          src={bgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* Dark Overlay */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* Red Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,0,0,0.5) 0%, transparent 65%)",
        }}
      />

      {/* Scan Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,1) 3px, rgba(255,255,255,1) 4px)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Animated Text */}
        <div
          className="font-serif leading-tight flex flex-wrap justify-center gap-x-[0.3em] gap-y-2"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 7.5rem)",
          }}
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = (i + 1) / words.length;

            const wordOpacity = useTransform(
              textSpring,
              [start * 0.6, end * 0.9],
              [0.08, 1]
            );

            const wordY = useTransform(
              textSpring,
              [start * 0.6, end * 0.9],
              [30, 0]
            );

            const isHighlight =
              word === "WEAPON." || word === "NOT";

            return (
              <motion.span
                key={i}
                style={{
                  opacity: wordOpacity,
                  y: wordY,
                  ...(isHighlight
                    ? {
                        WebkitTextStroke: "2px #cc0000",
                        textShadow:
                          "0 0 40px rgba(204,0,0,0.7)",
                      }
                    : {}),
                }}
                className={`inline-block ${
                  isHighlight
                    ? "text-transparent"
                    : "text-white"
                }`}
              >
                {word}
              </motion.span>
            );
          })}
        </div>

        {/* Bottom Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          className="mt-16 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-red-600" />

            <p className="text-white/50 text-sm md:text-base tracking-[0.35em] uppercase font-light">
              Since 2021 · United States
            </p>

            <div className="w-20 h-px bg-gradient-to-l from-transparent to-red-600" />
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            data-testid="button-manifesto-cta"
            className="group relative mt-4 px-12 py-5 bg-red-700 text-white font-bold uppercase tracking-[0.25em] text-sm overflow-hidden shadow-[0_0_40px_rgba(204,0,0,0.4)] hover:shadow-[0_0_80px_rgba(204,0,0,0.7)] transition-shadow duration-400"
          >
            <div className="absolute inset-0 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out origin-left" />

            <span className="relative z-10">
              Enlist Now
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}