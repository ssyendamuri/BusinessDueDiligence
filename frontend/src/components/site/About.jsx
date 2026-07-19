import { Reveal, SectionLabel } from "./Reveal";

const CHAPTERS = [
  {
    n: "01",
    title: "Who we are",
    body:
      "At Business Due Diligence (BDD), we help investors, business buyers, lenders, accountants, lawyers and owners make decisions with confidence. We go beyond financial statements to uncover the true picture of a business.",
  },
  {
    n: "02",
    title: "What we reveal",
    body:
      "Opportunities, hidden risks, compliance issues and operational weaknesses — identified before you commit. We don't just verify information, we reveal the real business behind the numbers.",
  },
  {
    n: "03",
    title: "How we work",
    body:
      "Independent, commercially focused and tailored to Australian regulations. Plain-English reports with clear findings, risk ratings and practical recommendations you can act on.",
  },
];

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="relative bg-navy text-white overflow-hidden">
      <div className="grain-overlay" />
      <div className="relative max-w-[1300px] mx-auto px-5 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <SectionLabel dark>About Business Due Diligence</SectionLabel>
            <Reveal>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
                Deep insight.
                <br />
                <span className="gold-gradient-text italic">Smarter decisions.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 text-white/70 leading-relaxed max-w-md">
                Our mission is to help businesses and investors make confident decisions
                through independent, professional and comprehensive due diligence.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 relative">
                <div className="absolute -inset-3 border border-gold/25 rounded-sm" />
                <div className="relative overflow-hidden rounded-sm">
                  <img
                    src={ABOUT_IMG}
                    alt="Business professionals reviewing due diligence documents"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="divide-y divide-white/10 border-t border-white/10">
              {CHAPTERS.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.08}>
                  <div className="grid grid-cols-[auto,1fr] gap-6 md:gap-10 py-9 group">
                    <span className="font-serif text-5xl md:text-6xl gold-gradient-text leading-none">
                      {c.n}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl md:text-3xl text-white">{c.title}</h3>
                      <p className="mt-3 text-white/65 leading-relaxed max-w-xl">{c.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
