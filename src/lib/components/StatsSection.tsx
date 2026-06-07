import { useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useScroll,
  useSpring,
} from "framer-motion";
import { useInView } from "framer-motion";

function Counter({
  from,
  to,
  duration = 2.5,
  suffix = "",
}: {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
}) {
  const nodeRef = useRef(null);

  const isInView = useInView(nodeRef, {
    once: true,
    margin: "-80px",
  });

  const count = useMotionValue(from);

  const rounded = useTransform(count, (v) => Math.round(v) + suffix);

  useEffect(() => {
    if (isInView) {
      const c = animate(count, to, {
        duration,
        ease: [0.16, 1, 0.3, 1],
      });

      return c.stop;
    }
  }, [isInView, count, to, duration]);

  return <motion.span ref={nodeRef}>{rounded}</motion.span>;
}

const stats = [
  {
    value: 200,
    suffix: "+",
    label: "Clients Scaled",
    sub: "And counting",
  },
  {
    value: 98,
    suffix: "%",
    label: "Satisfaction Rate",
    sub: "Industry leading",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years On Target",
    sub: "Battle-hardened",
  },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawBgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-15%", "15%"]
  );

  const bgY = useSpring(rawBgY, {
    stiffness: 40,
    damping: 15,
  });

  const quoteRef = useRef(null);

  const { scrollYProgress: quoteProgress } = useScroll({
    target: quoteRef,
    offset: ["start 80%", "start 20%"],
  });

  const quoteSpring = useSpring(quoteProgress, {
    stiffness: 60,
    damping: 20,
  });

  const quoteScale = useTransform(
    quoteSpring,
    [0, 1],
    [0.9, 1]
  );

  const quoteOpacity = useTransform(
    quoteSpring,
    [0, 1],
    [0, 1]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-black"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 w-full h-[130%] -top-[15%] pointer-events-none"
        style={{
          y: bgY,
          background:
            "radial-gradient(circle at center, rgba(139,0,0,0.25) 0%, rgba(0,0,0,1) 70%)",
        }}
      />

      {/* Heavy overlay */}
      <div className="absolute inset-0 bg-black/85 pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(139,0,0,0.3) 0%, transparent 65%)",
        }}
      />

      {/* QUOTE BLOCK */}
      <div className="relative z-10 py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            ref={quoteRef}
            style={{
              scale: quoteScale,
              opacity: quoteOpacity,
            }}
            className="max-w-5xl mx-auto text-center mb-28"
          >
            <div className="text-8xl font-serif text-red-700/30 leading-none mb-4 select-none">
              "
            </div>

            <h2
              className="font-serif leading-tight text-transparent bg-clip-text mb-4"
              style={{
                fontSize: "clamp(1.6rem, 4.5vw, 4rem)",
                backgroundImage:
                  "linear-gradient(135deg, #ffffff 0%, #cc0000 50%, #c9a84c 100%)",
              }}
            >
              We don't spray and pray. Every campaign is a calculated,
              high-precision strike designed to blow up your competition.
            </h2>

            <div className="text-8xl font-serif text-red-700/30 leading-none mt-4 select-none rotate-180 inline-block">
              "
            </div>
          </motion.div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative text-center px-12 py-14 border border-white/5
                  hover:border-red-900/60 hover:bg-red-950/20 transition-all duration-500 group"
              >
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-red-700/0 group-hover:border-red-700/80 transition-all duration-500" />

                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-red-700/0 group-hover:border-red-700/80 transition-all duration-500" />

                <div
                  className="font-serif text-7xl md:text-8xl xl:text-9xl text-white leading-none mb-3"
                  style={{
                    textShadow:
                      "0 0 40px rgba(255,255,255,0.1)",
                  }}
                >
                  <Counter
                    from={0}
                    to={stat.value}
                    suffix={stat.suffix}
                  />
                </div>

                <div className="text-white font-bold tracking-[0.25em] uppercase text-base mb-1">
                  {stat.label}
                </div>

                <div className="text-white/40 text-sm tracking-widest">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}