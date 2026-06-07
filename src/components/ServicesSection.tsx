import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const services = [
  {
    num: "01",
    tag: "DIGITAL INFRASTRUCTURE",
    title: "WEB ARCHITECTURE",
    body: "We don't just design websites; we engineer high-performance digital assets. From seamless user interfaces to optimized backend structures, every pixel is calculated for speed, stability, and ruthless conversion.",
    metric: "SCALABLE DIGITAL ECOSYSTEMS",
  },
  {
    num: "02",
    tag: "BRAND VISIBILITY",
    title: "DIGITAL FOOTPRINT DOMINANCE",
    body: "We build an inescapable digital presence across all critical touchpoints. By saturating search engines, professional networks, and social channels, we plant your flag and position your brand as the undeniable authority in your sector.",
    metric: "360° MARKET PRESENCE",
  },
  {
    num: "03",
    tag: "TOP-OF-MIND ACQUISITION",
    title: "PRE-EMPTIVE MARKET CAPTURE",
    body: "We ensure your target demographic knows your name before they ever see your competitors. By deploying aggressive, highly targeted awareness campaigns, we monopolize customer attention and secure early market share.",
    metric: "FIRST-MOVER ADVANTAGE",
  },
  {
    num: "04",
    tag: "TARGETED ACQUISITION",
    title: "PRECISION MARKETING & ANALYTICS",
    body: "We treat your marketing budget with financial-grade rigor. By deploying advanced data analytics, SEO, and paid media modeling, we target your exact highest-converting audience. Zero wasted spend. Pure, trackable ROI.",
    metric: "EXPONENTIAL ROAS",
  },
  {
    num: "05",
    tag: "24/7 UPTIME & SECURITY",
    title: "CLOUD & SERVER MANAGEMENT",
    body: "Your business never sleeps, and neither should your infrastructure. We utilize elite DevOps architecture and cloud engineering practices to ensure ironclad cybersecurity, lightning-fast load times, and continuous operational governance.",
    metric: "ENTERPRISE-GRADE HOSTING",
  },
  {
    num: "06",
    tag: "MARKET POSITIONING",
    title: "CORPORATE BRAND STRATEGY",
    body: "We craft brand identities that command immediate industry authority. From high-level corporate messaging to visual positioning, we align your entire narrative to make the competition look obsolete.",
    metric: "UNFORGETTABLE IMPACT",
  },
];

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: headerRef, offset: ["start 80%", "start 20%"] });
  const headerY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const headerOp = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="services" className="relative py-36 bg-[#060606]">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none overflow-hidden"
        style={{ backgroundImage: "radial-gradient(circle, #cc0000 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-red-700/40 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-red-700/40 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div ref={headerRef} style={{ y: headerY, opacity: headerOp }} className="mb-20">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">What We Deploy</span>
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}>
            <span className="text-white">OUR </span>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #cc0000", textShadow: "0 0 40px rgba(204,0,0,0.4)" }}>ARSENAL</span>
          </h2>
          <p className="text-white/40 text-lg mt-4 font-light">
            The high-performance engines we deploy to secure your market dominance.
          </p>
        </motion.div>

        {/* Horizontal card deck */}
        <div className="relative -mx-6">
          <div className="overflow-x-auto pb-10 scrollbar-hide">
            <div className="flex flex-row flex-nowrap gap-6 px-6" style={{ width: "max-content" }}>
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onHoverStart={() => setActiveCard(i)}
                  onHoverEnd={() => setActiveCard(null)}
                  className="relative flex-shrink-0 cursor-pointer"
                  style={{
                    width: "380px",
                    zIndex: activeCard === i ? 20 : services.length - i,
                    transform: activeCard === i ? "translateY(-14px)" : "none",
                    transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  <div className={`relative border h-[520px] flex flex-col justify-between overflow-hidden transition-all duration-500
                    ${activeCard === i
                      ? "border-red-700/80 bg-[#0f0505] shadow-[0_0_60px_rgba(139,0,0,0.35)]"
                      : "border-white/8 bg-[#080808]"}`}
                  >
                    {/* Animated top bar */}
                    <div className={`absolute top-0 left-0 h-[2px] bg-gradient-to-r from-red-700 via-yellow-500 to-red-700 transition-all duration-700 ${activeCard === i ? "w-full" : "w-0"}`} />

                    {/* Content */}
                    <div className="p-11 flex flex-col h-full">
                      {/* Number watermark */}
                      <div className="absolute top-4 right-6 font-serif text-[100px] leading-none text-white/[0.03] select-none pointer-events-none">
                        {s.num}
                      </div>

                      <div className="flex-1">
                        <span className="text-[10px] text-red-500/80 tracking-[0.35em] uppercase font-bold block mb-5">{s.tag}</span>
                        <h3 className={`font-serif text-2xl leading-tight mb-6 transition-colors duration-300 ${activeCard === i ? "text-white" : "text-white/80"}`}>
                          {s.title}
                        </h3>
                        <p className="text-white/50 text-sm leading-loose">{s.body}</p>
                      </div>

                      {/* Metric bottom */}
                      <div className="mt-10 pt-7 border-t border-white/8">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-px bg-red-600" />
                          <span className="text-yellow-500/90 text-[10px] font-bold tracking-[0.25em] uppercase">{s.metric}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <motion.div className="flex items-center gap-3 mt-6 px-6 text-white/25"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="w-8 h-px bg-white/20" />
          <span className="text-xs tracking-[0.25em] uppercase">Scroll sideways to explore all 6</span>
        </motion.div>
      </div>
    </section>
  );
}
