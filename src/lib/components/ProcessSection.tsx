import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Target Acquisition",
    desc: "Deep recon. We map your market, dissect competitors, and locate every opening. You can't hit what you haven't studied.",
    accent: "Market Analysis",
  },
  {
    num: "02",
    title: "Strategy Briefing",
    desc: "Every campaign starts in the war room. We build the blueprint — channel mix, budget allocation, timeline, and KPIs. Nothing launches without a plan.",
    accent: "Campaign Planning",
  },
  {
    num: "03",
    title: "Execute & Launch",
    desc: "Servers go live. Ads fire. Content deploys. Full-spectrum execution with military precision — on time, on brief, no excuses.",
    accent: "Full Deployment",
  },
  {
    num: "04",
    title: "Track & Dominate",
    desc: "Live dashboards. Weekly reports. Real-time optimization. We adjust fire until every metric is in the green and you own the space.",
    accent: "Data Optimization",
  },
];

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 50%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });

  const { scrollYProgress: headerProg } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "start 30%"],
  });
  const headerY = useTransform(headerProg, [0, 1], [70, 0]);
  const headerOp = useTransform(headerProg, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="py-36 bg-[#040404] relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-[20%] bottom-0 w-px bg-gradient-to-b from-transparent via-red-900/20 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-[20%] bottom-0 w-px bg-gradient-to-b from-transparent via-red-900/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div
          style={{ y: headerY, opacity: headerOp }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="w-12 h-px bg-red-700" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">The Method</span>
            <div className="w-12 h-px bg-red-700" />
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
            <span className="text-white">HOW WE </span>
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "2px #cc0000", textShadow: "0 0 30px rgba(204,0,0,0.3)" }}
            >
              OPERATE
            </span>
          </h2>
          <p className="text-white/30 tracking-[0.3em] uppercase text-sm mt-5 font-light">
            Four steps. Zero shortcuts. Guaranteed results.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Timeline line track */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />
          {/* Animated fill */}
          <motion.div
            className="absolute left-[39px] md:left-1/2 top-0 w-px bg-gradient-to-b from-red-700 via-red-600 to-yellow-500 -translate-x-1/2 origin-top"
            style={{ scaleY: lineScaleY, height: "100%" }}
          />

          <div className="space-y-28">
            {steps.map((step, i) => {
              const isRight = i % 2 !== 0;
              return (
                <div
                  key={i}
                  className={`relative flex ${isRight ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-0`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[39px] md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                      className="w-10 h-10 rounded-full border-2 border-red-700 bg-[#040404] flex items-center justify-center
                        shadow-[0_0_20px_rgba(204,0,0,0.4)]"
                    >
                      <div className="w-4 h-4 rounded-full bg-red-600" />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isRight ? 70 : -70, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full md:w-[calc(50%-40px)] pl-20 md:pl-0 ${isRight ? "md:pr-14" : "md:pl-14"}`}
                  >
                    <div className="group relative border border-white/6 bg-black/50 p-8 md:p-10
                      hover:border-red-800/50 hover:bg-red-950/10 transition-all duration-500
                      hover:shadow-[0_0_40px_rgba(139,0,0,0.15)]"
                    >
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-700 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-600 origin-left" />

                      <span className="text-xs text-red-500/70 tracking-[0.35em] uppercase font-bold">
                        {step.accent}
                      </span>

                      <div className="flex items-baseline gap-4 mt-2 mb-4">
                        <span className="font-serif text-5xl text-white/10 leading-none select-none">
                          {step.num}
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl text-white leading-tight">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-white/50 text-base leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>

                  {/* Spacer for other side */}
                  <div className="hidden md:block w-[calc(50%-40px)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
