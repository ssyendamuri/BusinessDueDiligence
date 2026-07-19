import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionLabel } from "./Reveal";
import { WHY_CHOOSE } from "../../data/content";

const IMG =
  "https://images.unsplash.com/photo-1579532582937-16c108930bf6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000";

export default function WhyChoose() {
  return (
    <section
      id="why"
      data-testid="why-section"
      className="relative bg-navy-ink text-white py-24 md:py-32 overflow-hidden"
    >
      <div className="grain-overlay" />
      <div className="relative max-w-[1300px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4">
            <SectionLabel dark>Why Choose BDD</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight">
              Reasons clients{" "}
              <span className="gold-gradient-text italic">trust us.</span>
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed">
              Independent advice, commercial experience and transparent reporting — every
              engagement delivered to Australian standards.
            </p>
            <div className="mt-9 relative">
              <div className="absolute -inset-2 border border-gold/25 rounded-sm" />
              <img src={IMG} alt="Financial analysis close up" className="relative w-full h-56 object-cover rounded-sm" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-2">
              {WHY_CHOOSE.map((w, i) => (
                <motion.div
                  key={w.title}
                  data-testid={`why-item-${i}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.07 }}
                  className="flex gap-4 py-5 border-b border-white/10 group"
                >
                  <span className="mt-0.5 shrink-0 w-8 h-8 grid place-items-center rounded-full border border-gold/40 text-gold group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                    <Check size={16} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white text-lg">{w.title}</h3>
                    <p className="mt-1 text-white/55 text-sm leading-relaxed">{w.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
