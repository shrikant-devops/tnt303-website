import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const testimonials = [
  {
    name: "Marcus Rivera",
    company: "Rivera Automotive Group",
    role: "Founder & CEO",
    text: "TNT 303 didn't just build us a website — they built us a weapon. Our online leads tripled in the first 60 days. This isn't marketing. It's warfare.",
    result: "3× leads in 60 days",
    stars: 5,
  },
  {
    name: "Sophia Chen",
    company: "Apex Fitness Studios",
    role: "Director of Growth",
    text: "Their digital marketing strategy was unlike anything we'd seen. Calculated, aggressive, and completely on-target. Membership sign-ups are up 180%.",
    result: "+180% memberships",
    stars: 5,
  },
  {
    name: "Derek Holman",
    company: "Holman Law Group",
    role: "Managing Partner",
    text: "We needed a firm that could match our standards. TNT 303 delivered a brand identity and digital presence that commands the room. Absolutely elite.",
    result: "Dominant local presence",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 80%", "start 10%"] });
  const headerY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const headerOp = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="results" ref={sectionRef} className="relative py-36 bg-[#060606] overflow-hidden">
      {/* Faint diagonal lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #cc0000 0px, #cc0000 1px, transparent 1px, transparent 60px)",
        }}
      />

      <div className="container mx-auto px-6">
        <motion.div style={{ y: headerY, opacity: headerOp }} className="mb-24">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">Client Results</span>
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
            <span className="text-white">TARGETS </span>
            <span className="text-transparent"
              style={{ WebkitTextStroke: "2px #cc0000", textShadow: "0 0 30px rgba(204,0,0,0.3)" }}
            >HIT</span>
          </h2>
          <p className="text-white/30 tracking-[0.3em] uppercase text-sm mt-4 font-light">
            Real campaigns. Real results. Real damage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 70, rotateX: -8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="relative h-full border border-white/6 bg-black/60 backdrop-blur-sm
                hover:border-red-800/60 transition-all duration-600
                hover:shadow-[0_0_50px_rgba(139,0,0,0.2)] overflow-hidden"
              >
                {/* Animated top border */}
                <div className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-red-700 via-yellow-500 to-red-700 group-hover:w-full transition-all duration-700" />

                {/* Giant quote mark */}
                <div className="absolute top-4 right-6 font-serif text-[100px] leading-none text-red-900/20 select-none pointer-events-none">
                  "
                </div>

                <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.stars }).map((_, si) => (
                      <motion.svg
                        key={si}
                        className="w-4 h-4 fill-yellow-500"
                        viewBox="0 0 20 20"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + si * 0.07 + 0.3 }}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                  </div>

                  <p className="text-white/70 text-lg leading-relaxed flex-1 italic">
                    "{t.text}"
                  </p>

                  {/* Result badge */}
                  <div className="mt-8 mb-6 inline-flex items-center gap-3">
                    <div className="h-px w-8 bg-red-600" />
                    <span className="text-yellow-400 text-xs font-bold tracking-wider uppercase">
                      {t.result}
                    </span>
                  </div>

                  <div className="border-t border-white/8 pt-6">
                    <p className="font-bold text-white tracking-wide">{t.name}</p>
                    <p className="text-red-500 text-sm mt-1">{t.role}</p>
                    <p className="text-white/30 text-sm">{t.company}</p>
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
