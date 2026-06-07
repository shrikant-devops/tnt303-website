import { motion } from "framer-motion";
const bgSrc = "/tnt303-bg.jpeg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

const team = [
  {
    role: "THE COMMANDER",
    name: "Quasain",
    title: "Founder & Chief Executive",
    credential: "PGDM — MARKETING | XIME CHENNAI",
    bio: "The architect of TNT 303's overarching vision. Quasain built this agency on a single, uncompromising principle: absolute market dominance for our clients. Commanding the strategic direction, brand positioning, and aggressive acquisition models, he ensures that every campaign we launch is designed to capture market share and eliminate the competition. He doesn't just pitch marketing; he engineers scalable business growth.",
    photo: "/quasain.jpg",
    initial: "Q",
    isFounder: true,
  },
  {
    role: "THE ARSENAL",
    name: "Saumitra Sharma",
    title: "Lead Technical Architect",
    credential: "PGDM — FINTECH | XIME CHENNAI",
    bio: "A visionary strategy requires flawless execution. Operating on the technical frontlines, Saumitra ensures the digital infrastructure of TNT 303's clients is ironclad. With a rigorous foundation in IT, analytics, and DevOps architecture, he builds the high-performance engines that drive the agency's campaigns. From enterprise-grade cloud management to precision data tracking, he ensures every digital asset operates with zero downtime and maximum efficiency.",
    photo: "/saumitra.png",
    initial: "SS",
    isFounder: false,
  },
];

export default function CommandCenter() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticleBackground />
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={bgSrc} alt="" className="w-full h-full object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(139,0,0,0.3) 0%, transparent 70%)" }} />

        <motion.div className="relative z-10 text-center px-6"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">About Us</span>
            <div className="w-16 h-px bg-red-600" />
          </div>
          <h1 className="font-serif text-white leading-none mb-4" style={{ fontSize: "clamp(3rem, 10vw, 8rem)" }}>
            THE COMMAND CENTER.
          </h1>
          <p className="text-white/50 text-lg md:text-xl font-light tracking-wide">
            Led by strategic vision. Executed with technical precision.
          </p>
        </motion.div>
      </section>

      {/* Team */}
      <section className="relative py-32 px-6 bg-[#060606]">
        <div className="container mx-auto max-w-5xl">
          <div className="space-y-16">
            {team.map((member, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative border border-white/6 bg-black/50 overflow-hidden ${member.isFounder ? "border-t-2 border-t-red-700/60" : ""}`}>

                {/* Role label */}
                <div className="absolute top-0 left-0 bg-red-700 px-4 py-1.5">
                  <span className="text-[10px] font-bold tracking-[0.35em] text-white uppercase">{member.role}</span>
                </div>

                <div className={`p-10 md:p-14 pt-14 flex flex-col ${member.photo ? "md:flex-row" : ""} gap-12 items-start`}>
                  {/* Photo or Initial */}
                  <div className="flex-shrink-0">
                    {member.photo ? (
                      <div className="w-48 h-48 border-2 border-red-900/50 overflow-hidden">
                        <img src={member.photo} alt={member.name} className="w-full h-full object-cover object-top" />
                      </div>
                    ) : (
                      <div className="w-32 h-32 border-2 border-red-700/50 flex items-center justify-center
                        shadow-[0_0_30px_rgba(139,0,0,0.2)]">
                        <span className="font-serif text-5xl text-red-600">{member.initial}</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h2 className="font-serif text-4xl md:text-5xl text-white mb-2">{member.name}</h2>
                    <p className="text-red-500 font-bold tracking-wide text-base mb-3">{member.title}</p>
                    <p className="text-white/25 text-[10px] tracking-[0.35em] uppercase font-bold mb-8">{member.credential}</p>

                    <div className="w-16 h-px bg-red-700/50 mb-8" />

                    <p className="text-white/55 text-base leading-relaxed max-w-2xl">{member.bio}</p>
                  </div>
                </div>

                {/* Decorative corners */}
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-red-900/40" />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div className="text-center mt-24"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-white/30 text-sm tracking-[0.3em] uppercase mb-8">Ready to work with the best?</p>
            <motion.a href="/#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              data-testid="button-command-center-cta"
              className="group relative inline-flex px-12 py-5 bg-red-700 text-white font-bold uppercase tracking-[0.25em] text-sm overflow-hidden
                shadow-[0_0_30px_rgba(204,0,0,0.3)] hover:shadow-[0_0_60px_rgba(204,0,0,0.6)] transition-shadow duration-300">
              <div className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10">Establish Contact</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
