import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import Navbar from "../components/site/Navbar";
import Footer from "../components/site/Footer";
import ScrollToTop from "../components/site/ScrollToTop";
import { POSTS, formatDate } from "../data/blog";

export default function Blog() {
  const [featured, ...rest] = POSTS;

  return (
    <div data-testid="blog-page" className="bg-cream min-h-screen">
      <Navbar solid />

      {/* Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="grain-overlay" />
        <div className="relative max-w-[1300px] mx-auto px-5 md:px-10 pt-32 pb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs md:text-sm tracking-[0.25em] uppercase font-semibold text-gold">Insights & Resources</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight max-w-3xl leading-[1.03]">
            The BDD <span className="gold-gradient-text italic">Journal.</span>
          </h1>
          <p className="mt-6 text-white/65 max-w-xl leading-relaxed">
            Practical guidance on due diligence, business acquisitions and risk — written for
            Australian buyers, investors and owners.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-[1300px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={`/blog/${featured.slug}`}
            data-testid="blog-featured"
            className="group grid lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white rounded-sm overflow-hidden border border-navy/10 shadow-[0_8px_30px_rgba(15,31,63,0.06)] hover:shadow-[0_20px_50px_rgba(15,31,63,0.12)] transition-shadow duration-300"
          >
            <div className="relative overflow-hidden h-64 lg:h-full min-h-[300px]">
              <img
                src={featured.cover}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-gold text-navy text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full">
                {featured.category}
              </span>
            </div>
            <div className="p-7 lg:pr-12 lg:py-10">
              <div className="flex items-center gap-5 text-navy/50 text-sm">
                <span className="flex items-center gap-1.5"><CalendarDays size={15} /> {formatDate(featured.date)}</span>
                <span className="flex items-center gap-1.5"><Clock size={15} /> {featured.readingTime}</span>
              </div>
              <h2 className="mt-4 font-serif text-2xl md:text-3xl lg:text-4xl text-navy leading-tight group-hover:text-gold-dark transition-colors duration-300">
                {featured.title}
              </h2>
              <p className="mt-4 text-navy/65 leading-relaxed">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-gold-dark font-semibold">
                Read article
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </div>
          </Link>
        </motion.div>

        {rest.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {rest.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-white rounded-sm overflow-hidden border border-navy/10 hover:-translate-y-1 transition-transform duration-300">
                <div className="h-48 overflow-hidden">
                  <img src={p.cover} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <span className="text-xs text-gold-dark uppercase tracking-wide">{p.category}</span>
                  <h3 className="mt-2 font-serif text-xl text-navy leading-snug group-hover:text-gold-dark transition-colors">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
