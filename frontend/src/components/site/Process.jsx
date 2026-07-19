import { motion } from "framer-motion";
import { SectionLabel } from "./Reveal";
import { PROCESS } from "../../data/content";

export default function Process() {
  return (
    <section id="process" data-testid="process-section" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1300px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Our Process</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.03] tracking-tight">
            A rigorous, six-step{" "}
            <span className="text-gold-dark italic">methodology.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-navy/15 md:-translate-x-1/2" />
          <div className="space-y-4">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.title}
                data-testid={`process-step-${i}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid grid-cols-[auto,1fr] md:grid-cols-2 items-center gap-6 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className={`hidden md:block ${i % 2 === 1 ? "md:pl-16 md:text-left" : "md:pr-16 md:text-right"}`}>
                  <span className="font-serif text-7xl lg:text-8xl gold-gradient-text leading-none">
                    0{i + 1}
                  </span>
                </div>

                <div className="relative">
                  <span className="md:hidden absolute -left-[6px] top-2 w-3.5 h-3.5 rounded-full bg-gold ring-4 ring-cream" />
                  <div className={`bg-white rounded-sm border border-navy/10 p-7 ml-10 md:ml-0 shadow-[0_8px_30px_rgba(15,31,63,0.06)] ${i % 2 === 1 ? "md:mr-16" : "md:ml-16"}`}>
                    <span className="md:hidden font-serif text-3xl gold-gradient-text">0{i + 1}</span>
                    <h3 className="font-serif text-xl md:text-2xl text-navy mt-1">{p.title}</h3>
                    <p className="mt-2 text-navy/60 text-sm md:text-base leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
