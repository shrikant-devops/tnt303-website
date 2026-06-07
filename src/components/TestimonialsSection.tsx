import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const testimonials = [
  {
    company: "Aditya Birla Capital Ltd.",
    sector: "Financial Services",
    quote: "TNT 303 completely re-engineered our digital outreach. In the financial sector, there is zero room for guesswork. Their team brought an unmatched level of data-driven precision to our campaigns, optimizing our budget and targeting high-intent demographics with absolute accuracy. They don't just run marketing campaigns; they architect scalable market dominance. The ROI was immediate and undeniable.",
    author: "Executive Management, Aditya Birla Capital Ltd.",
    logo: "/logo-aditya-birla.jpeg",
    color: "#c9a84c",
  },
  {
    company: "Apollo Hospitals",
    sector: "Healthcare",
    quote: "In healthcare, trust, speed, and precision are paramount. TNT 303 overhauled our digital infrastructure, creating a highly targeted patient acquisition system that operated flawlessly. Their strategies cut through the noise of a saturated market, delivering a sophisticated digital presence that expanded our reach while maintaining our institutional authority. A truly elite operational partner.",
    author: "Executive Management, Apollo Hospitals",
    logo: "/logo-apollo.png",
    color: "#cc0000",
  },
  {
    company: "Shree Mahakal Logistics",
    sector: "Logistics & Supply Chain",
    quote: "In the logistics sector, visibility, speed, and reliability are everything. TNT 303 engineered a digital growth strategy that brought in high-value B2B contracts with absolute precision. Their campaigns run like a perfectly optimized supply chain — no wasted movement, no lost budget, just direct, measurable impact on our bottom line.",
    author: "Executive Management, Shree Mahakal Logistics",
    logo: "/logo-mahakal.jpg",
    color: "#cc0000",
  },
  {
    company: "Shri Hit Harivansh Builders",
    sector: "Real Estate",
    quote: "Real estate requires a foundation of trust and a highly targeted approach to reach the right investors. TNT 303 architected a digital presence for us that feels as premium as the properties we build. They didn't just design a website; they deployed a targeted lead-generation system that drove serious, high-intent buyers straight to our projects.",
    author: "Executive Management, Shri Hit Harivansh Builders",
    logo: "/logo-hitashram.jpg",
    color: "#c9a84c",
  },
];

export default function TestimonialsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: headerRef, offset: ["start 80%", "start 20%"] });
  const headerY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const headerOp = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="results" className="relative py-36 bg-[#040404] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "repeating-linear-gradient(45deg, #cc0000 0px, #cc0000 1px, transparent 1px, transparent 60px)" }} />

      <div className="container mx-auto px-6">
        <motion.div ref={headerRef} style={{ y: headerY, opacity: headerOp }} className="mb-20 text-center">
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">Social Proof</span>
            <div className="w-16 h-px bg-red-600" />
          </div>
          <h2 className="font-serif leading-tight mb-4" style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}>
            <span className="text-white">THE IMPACT HITS </span>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #cc0000" }}>BEFORE THE SOUND DOES.</span>
          </h2>
          <p className="text-white/40 text-base max-w-2xl mx-auto font-light">
            Our execution is so precise, our clients see the explosive growth before the market even hears it coming.
          </p>
        </motion.div>

        {/* 2×2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="relative border border-white/6 bg-black/60 backdrop-blur-sm overflow-hidden h-full
                hover:border-red-800/50 transition-all duration-600 hover:shadow-[0_0_50px_rgba(139,0,0,0.18)]">
                <div className={`absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-700`}
                  style={{ background: `linear-gradient(to right, ${t.color}, transparent)` }} />

                <div className="p-8 md:p-10 flex flex-col h-full">
                  {/* Company logo + name */}
                  <div className="flex items-center gap-5 mb-7">
                    <div className="w-20 h-16 flex-shrink-0 flex items-center justify-center bg-white/5 border border-white/10 p-2">
                      <img
                        src={t.logo}
                        alt={t.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-white font-bold tracking-wide text-sm">{t.company}</div>
                      <div className="text-white/35 text-xs tracking-[0.2em] uppercase mt-0.5">{t.sector}</div>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="relative flex-1">
                    <div className="absolute -top-2 -left-1 font-serif text-[60px] leading-none select-none pointer-events-none"
                      style={{ color: `${t.color}20` }}>"</div>
                    <p className="text-white/60 text-sm leading-relaxed relative z-10 italic pt-4">{t.quote}</p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/8 flex items-center gap-3">
                    <div className="w-5 h-px" style={{ background: t.color }} />
                    <span className="text-white/35 text-xs tracking-wide">{t.author}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
