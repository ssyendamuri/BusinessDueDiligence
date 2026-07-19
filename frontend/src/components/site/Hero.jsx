import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { CONTACT } from "../../data/content";

const HERO_IMG =
  "https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600";

const lineParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const lineChild = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const Line = ({ children }) => (
  <span className="line-mask">
    <motion.span variants={lineChild} className="block">
      {children}
    </motion.span>
  </span>
);

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative min-h-[100svh] overflow-hidden bg-navy"
    >
      {/* Parallax background image */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <img src={HERO_IMG} alt="Business professionals in a Melbourne boardroom" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      <div className="grain-overlay" />

      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-[1300px] mx-auto px-5 md:px-10 min-h-[100svh] flex flex-col justify-center pt-24 pb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-[11px] tracking-[0.28em] uppercase text-gold">
            <ShieldCheck size={14} /> Independent • Objective • Trusted
          </span>
        </motion.div>

        <motion.h1
          variants={lineParent}
          initial="hidden"
          animate="show"
          className="font-serif text-white text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.6rem] leading-[0.95] tracking-tight max-w-5xl"
        >
          <Line>Know before</Line>
          <Line>
            you <span className="gold-gradient-text italic">invest.</span>
          </Line>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-8 max-w-xl text-white/75 text-base md:text-lg leading-relaxed"
        >
          We help buyers, investors, lenders and business owners make informed decisions
          with independent, professional due diligence — revealing the real business behind
          the numbers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <a
            href="#contact"
            data-testid="hero-cta-primary"
            className="group inline-flex items-center gap-2 rounded-full bg-gold text-navy px-7 py-3.5 font-semibold hover:bg-gold-dark transition-colors duration-300"
          >
            Get a Free Consultation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <a
            href={CONTACT.phoneHref}
            data-testid="hero-cta-phone"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white px-7 py-3.5 font-medium hover:border-gold hover:text-gold transition-colors duration-300"
          >
            <Phone size={18} /> {CONTACT.phone}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl border-t border-white/10 pt-8"
        >
          {[
            ["18+", "Due diligence services"],
            ["100%", "Independent & confidential"],
            ["Fixed-fee", "Transparent pricing"],
            ["AU-focused", "Local expertise"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-serif text-gold text-2xl md:text-3xl">{n}</div>
              <div className="text-white/55 text-xs md:text-sm mt-1">{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
