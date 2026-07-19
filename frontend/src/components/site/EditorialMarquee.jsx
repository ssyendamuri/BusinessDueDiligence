import Marquee from "react-fast-marquee";

const WORDS = ["Inspect", "Analyze", "Assess", "Assure"];

export default function EditorialMarquee() {
  return (
    <section data-testid="marquee-section" className="bg-cream border-y border-navy/10 py-8 md:py-10 overflow-hidden">
      <Marquee speed={45} gradient={false} autoFill>
        {WORDS.map((w, i) => (
          <span key={`${w}-${i}`} className="flex items-center">
            <span className="font-serif italic text-navy text-4xl md:text-6xl px-8">{w}</span>
            <span className="text-gold text-3xl md:text-5xl">•</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
