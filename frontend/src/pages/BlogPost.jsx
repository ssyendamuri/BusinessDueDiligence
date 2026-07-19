import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Check } from "lucide-react";
import Navbar from "../components/site/Navbar";
import Footer from "../components/site/Footer";
import ScrollToTop from "../components/site/ScrollToTop";
import { getPost, formatDate } from "../data/blog";

const Block = ({ block }) => {
  if (block.t === "h2")
    return <h2 className="font-serif text-2xl md:text-3xl text-navy mt-12 mb-4 leading-snug">{block.c}</h2>;
  if (block.t === "lead")
    return <p className="text-navy font-semibold mt-6 mb-3">{block.c}</p>;
  if (block.t === "ul")
    return (
      <ul className="my-4 grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
        {block.c.map((item, i) => (
          <li key={i} className="flex gap-3 text-navy/70">
            <Check size={17} className="text-gold-dark shrink-0 mt-1" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  return <p className="text-navy/75 leading-relaxed text-lg mt-4">{block.c}</p>;
};

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <div className="bg-cream min-h-screen">
        <Navbar solid />
        <div className="max-w-[900px] mx-auto px-5 pt-40 pb-32 text-center">
          <h1 className="font-serif text-3xl text-navy">Article not found</h1>
          <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-gold-dark font-semibold">
            <ArrowLeft size={16} /> Back to blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div data-testid="blog-post-page" className="bg-cream min-h-screen">
      <Navbar solid />

      {/* Header */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="grain-overlay" />
        <div className="relative max-w-[820px] mx-auto px-5 md:px-10 pt-32 pb-14">
          <Link to="/blog" data-testid="blog-back" className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors text-sm mb-8">
            <ArrowLeft size={16} /> All articles
          </Link>
          <span className="block text-xs text-gold uppercase tracking-[0.2em]">{post.category}</span>
          <h1 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.08]">{post.title}</h1>
          <div className="mt-6 flex items-center gap-5 text-white/60 text-sm">
            <span className="flex items-center gap-1.5"><CalendarDays size={15} /> {formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock size={15} /> {post.readingTime}</span>
          </div>
        </div>
      </section>

      {/* Cover */}
      <div className="max-w-[1000px] mx-auto px-5 md:px-10 -mt-8 relative z-10">
        <div className="overflow-hidden rounded-sm border border-navy/10">
          <img src={post.cover} alt={post.title} className="w-full h-64 md:h-96 object-cover" />
        </div>
      </div>

      {/* Body */}
      <article className="max-w-[820px] mx-auto px-5 md:px-10 py-14 md:py-20">
        {post.content.map((block, i) => (
          <Block key={i} block={block} />
        ))}

        {/* CTA */}
        <div className="mt-16 relative bg-navy rounded-sm p-8 md:p-10 overflow-hidden">
          <div className="grain-overlay" />
          <div className="relative">
            <h3 className="font-serif text-2xl md:text-3xl text-white">Planning an acquisition or investment?</h3>
            <p className="mt-3 text-white/65 max-w-lg">
              Book a complimentary consultation and get an independent, fixed-fee due diligence
              proposal tailored to your transaction.
            </p>
            <Link
              to="/#contact"
              data-testid="blog-cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold text-navy px-6 py-3 font-semibold hover:bg-gold-dark transition-colors duration-300"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <p className="mt-10 text-navy/45 text-sm italic border-t border-navy/10 pt-6">
          This article provides general information only and does not constitute legal, tax or
          financial advice. Obtain independent professional advice before making any decision.
        </p>
      </article>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
