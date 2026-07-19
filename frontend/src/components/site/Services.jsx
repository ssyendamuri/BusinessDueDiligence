import { motion } from "framer-motion";
import { SectionLabel } from "./Reveal";
import { SERVICES } from "../../data/content";

export default function Services() {
  return (
    <section id="services" data-testid="services-section" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1300px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-14">
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.03] tracking-tight">
            A complete view of the business —{" "}
            <span className="text-gold-dark italic">not just the numbers.</span>
          </h2>
          <p className="mt-6 text-navy/65 text-lg leading-relaxed">
            Eighteen specialised services covering every dimension of risk, opportunity and
            value across Australian businesses.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.name}
                data-testid={`service-card-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white rounded-sm p-7 border-t-2 border-transparent hover:border-gold shadow-[0_8px_30px_rgba(15,31,63,0.06)] hover:shadow-[0_18px_50px_rgba(15,31,63,0.12)] hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-300"
              >
                <div className="w-12 h-12 grid place-items-center rounded-full bg-navy text-gold group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-serif text-xl text-navy leading-snug">{s.name}</h3>
                <p className="mt-2.5 text-sm text-navy/60 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
