import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT, NAV_LINKS, SERVICES } from "../../data/content";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-navy-ink text-white overflow-hidden">
      <div className="grain-overlay" />
      <div className="relative max-w-[1300px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/bdd-logo.jpeg"
                alt="Business Due Diligence Australia logo"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-gold/50"
              />
              <span className="leading-none">
                <span className="block font-serif text-white text-xl">Business</span>
                <span className="block text-gold text-[11px] tracking-[0.3em] uppercase">Due Diligence</span>
              </span>
            </div>
            <p className="mt-6 text-white/60 leading-relaxed max-w-xs">
              Independent, professional and comprehensive due diligence for Australian
              businesses. Know before you invest.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-gold text-sm tracking-widest uppercase mb-5">Navigate</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={`/${l.href}`} className="text-white/70 hover:text-gold transition-colors duration-300 text-sm">{l.label}</a>
                </li>
              ))}
              <li>
                <Link to="/blog" data-testid="footer-blog" className="text-white/70 hover:text-gold transition-colors duration-300 text-sm">Blog</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-gold text-sm tracking-widest uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.name}>
                  <a href="/#services" className="text-white/70 hover:text-gold transition-colors duration-300 text-sm">{s.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-gold text-sm tracking-widest uppercase mb-5">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone size={16} className="text-gold shrink-0 mt-0.5" />
                <a href={CONTACT.phoneHref} className="text-white/80 hover:text-gold transition-colors">{CONTACT.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT.email}`} className="text-white/80 hover:text-gold transition-colors break-all">{CONTACT.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span className="text-white/80">{CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Business Due Diligence Pty Ltd · ABN {CONTACT.abn}
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/privacy" data-testid="footer-privacy" className="text-white/60 hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/disclaimer" data-testid="footer-disclaimer" className="text-white/60 hover:text-gold transition-colors">Disclaimer</Link>
            <a href="#home" className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors">
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
