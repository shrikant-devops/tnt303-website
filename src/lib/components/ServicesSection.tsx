import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Globe, Target, Server, Zap } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Website Creation",
    tag: "Digital Fortresses",
    description:
      "We don't build websites. We build precision-engineered digital war machines — fast, ruthless, and conversion-optimized. Every pixel is a weapon.",
    icon: Globe,
    stat: "3× avg traffic boost",
  },
  {
    num: "02",
    title: "Digital Marketing",
    tag: "Targeted Strikes",
    description:
      "SEO, paid ads, social dominance — every campaign is a calculated hit. We aim before we fire. Zero wasted spend.",
    icon: Target,
    stat: "5× avg ROAS",
  },
  {
    num: "03",
    title: "Live Server Management",
    tag: "24/7 Iron Shield",
    description:
      "Your business never sleeps. Neither do we. 99.9% uptime, threat monitoring, lightning-fast infrastructure — your digital HQ never falls.",
    icon: Server,
    stat: "99.9% uptime SLA",
  },
  {
    num: "04",
    title: "Brand Strategy",
    tag: "Identity Warfare",
    description:
      "We architect identities that command instant authority. Logo, voice, positioning — everything aligned to make your competition look amateur.",
    icon: Zap,
    stat: "Unforgettable first strike",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 30%"] });
  const springProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const x = useTransform(springProgress, [0, 1], [index % 2 === 0 ? -80 : 80, 0]);
  const opacity = useTransform(springProgress, [0, 1], [0, 1]);

  return (
    <motion.div ref={ref} style={{ x, opacity }} className="group relative">
      <div className="relative border border-white/8 bg-black/60 backdrop-blur-sm overflow-hidden
        hover:border-red-800/60 transition-all duration-700
        hover:shadow-[0_0_60px_rgba(139,0,0,0.25)] cursor-default"
      >
        {/* Red accent top bar */}
        <motion.div
          className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-red-700 via-yellow-500 to-red-700 w-0 group-hover:w-full transition-all duration-700"
        />

        {/* Large number watermark */}
        <div className="absolute top-4 right-6 font-serif text-[120px] leading-none text-white/[0.03] select-none pointer-events-none">
          {service.num}
        </div>

        <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row gap-10 items-start">
          {/* Icon column */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 border border-red-900/60 flex items-center justify-center
              group-hover:border-red-600 group-hover:shadow-[0_0_20px_rgba(204,0,0,0.3)]
              transition-all duration-500"
            >
              <service.icon className="w-7 h-7 text-red-600 group-hover:text-yellow-400 transition-colors duration-500" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <span className="text-xs text-red-500 tracking-[0.3em] uppercase font-bold">
              {service.tag}
            </span>
            <h3 className="font-serif text-4xl md:text-5xl text-white mt-2 mb-4 leading-tight">
              {service.title}
            </h3>
            <p className="text-white/60 text-lg leading-relaxed max-w-xl">{service.description}</p>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-red-700/50 to-transparent" />
              <span className="text-yellow-500 text-sm font-bold tracking-wider uppercase">
                {service.stat}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start 80%", "start 20%"],
  });
  const headerY = useTransform(headerProgress, [0, 1], [60, 0]);
  const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1]);

  return (
    <section id="services" className="relative py-36 overflow-hidden bg-[#060606]">
      {/* Background dot grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #cc0000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Side glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-red-700/50 to-transparent" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-red-700/50 to-transparent" />

      <div className="container mx-auto px-6">
        <motion.div
          ref={headerRef}
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-24"
        >
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">
              What We Do
            </span>
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}>
            <span className="text-white">OUR </span>
            <span className="text-transparent"
              style={{
                WebkitTextStroke: "2px #cc0000",
                textShadow: "0 0 40px rgba(204,0,0,0.4)",
              }}
            >ARSENAL</span>
          </h2>
          <p className="text-white/40 text-xl mt-4 tracking-widest uppercase font-light">
            Weapons of Mass Conversion
          </p>
        </motion.div>

        <div className="space-y-6">
          {services.map((s, i) => (
            <ServiceCard key={i} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
