import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

const team = [
  {
    role: "THE COMMANDER",
    name: "Quasain",
    title: "Founder & Chief Executive",
    credential: "PGDM — MARKETING | XIME CHENNAI",
    photo: "/quasain.jpg",
    initial: "Q",
    accentColor: "#cc0000",
  },
  {
    role: "THE ARSENAL",
    name: "Saumitra Sharma",
    title: "Lead Technical Architect",
    credential: "PGDM — FINTECH | XIME CHENNAI",
    photo: "/saumitra.png",
    initial: "SS",
    accentColor: "#c9a84c",
  },
];

export default function CommandCenterSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: headerRef, offset: ["start 80%", "start 20%"] });
  const headerY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const headerOp = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="command-center" className="relative py-36 bg-[#050505]">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #cc0000 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(139,0,0,0.12) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div ref={headerRef} style={{ y: headerY, opacity: headerOp }} className="mb-20">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">The People</span>
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
            <span className="text-white">THE COMMAND </span>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #cc0000", textShadow: "0 0 30px rgba(204,0,0,0.3)" }}>CENTER.</span>
          </h2>
          <p className="text-white/40 text-lg mt-4 font-light">
            Led by strategic vision. Executed with technical precision.
          </p>
        </motion.div>

        {/* Team cards — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border border-white/6 bg-black/50 overflow-hidden
                hover:border-red-800/50 hover:shadow-[0_0_50px_rgba(139,0,0,0.15)] transition-all duration-500"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700"
                style={{ background: `linear-gradient(to right, ${member.accentColor}, transparent)` }} />

              {/* Role tag */}
              <div className="absolute top-0 left-0 px-4 py-1.5" style={{ background: member.accentColor === "#cc0000" ? "#7f1d1d" : "#78350f" }}>
                <span className="text-[9px] font-bold tracking-[0.35em] text-white uppercase">{member.role}</span>
              </div>

              <div className="flex items-center gap-7 p-8 pt-12">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 border-2 overflow-hidden"
                    style={{ borderColor: `${member.accentColor}60` }}>
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-3xl text-white mb-1">{member.name}</h3>
                  <p className="font-bold tracking-wide text-sm mb-2" style={{ color: member.accentColor }}>{member.title}</p>
                  <p className="text-white/25 text-[9px] tracking-[0.3em] uppercase">{member.credential}</p>
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white/8" />
            </motion.div>
          ))}
        </div>

        {/* CTA to full page */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center"
        >
          <Link href="/command-center">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 px-10 py-4 border border-white/20 text-white
                font-bold uppercase tracking-[0.25em] text-sm cursor-pointer
                hover:border-red-700/60 hover:shadow-[0_0_30px_rgba(204,0,0,0.2)] transition-all duration-300"
            >
              <div className="absolute inset-0 bg-red-900/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="relative z-10">View Full Dossier</span>
              <svg className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
