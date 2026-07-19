import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, CONTACT } from "../../data/content";

export default function Navbar({ solid = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const opaque = solid || scrolled || !isHome;

  // hash link that also works from non-home routes
  const hashHref = (href) => (isHome ? href : `/${href}`);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 border-b ${
        opaque
          ? "bg-navy/90 backdrop-blur-md border-white/10 shadow-[0_8px_30px_rgba(10,17,40,0.35)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-[1300px] mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between">
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 group">
          <img
            src="/bdd-logo.jpeg"
            alt="Business Due Diligence Australia logo"
            className="w-11 h-11 rounded-full object-cover ring-1 ring-gold/50 group-hover:ring-gold transition-[box-shadow] duration-300"
          />
          <span className="leading-none">
            <span className="block font-serif text-white text-[17px] tracking-wide">Business</span>
            <span className="block text-gold text-[10px] tracking-[0.3em] uppercase">Due Diligence</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={hashHref(l.href)}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className="relative text-sm text-white/80 hover:text-white transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/blog"
              data-testid="nav-link-blog"
              className="relative text-sm text-white/80 hover:text-white transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              Blog
            </Link>
          </li>
        </ul>

        <div className="hidden lg:flex items-center gap-5">
          <a href={CONTACT.phoneHref} className="flex items-center gap-2 text-sm text-white/80 hover:text-gold transition-colors duration-300">
            <Phone size={15} className="text-gold" /> {CONTACT.phone}
          </a>
          <a
            href={hashHref("#contact")}
            data-testid="nav-cta"
            className="rounded-full bg-gold text-navy px-5 py-2.5 text-sm font-semibold hover:bg-gold-dark transition-colors duration-300"
          >
            Free Consultation
          </a>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-navy border-t border-white/10 px-5 py-6">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={hashHref(l.href)}
                  onClick={() => setOpen(false)}
                  className="block text-white/85 hover:text-gold transition-colors py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/blog"
                onClick={() => setOpen(false)}
                className="block text-white/85 hover:text-gold transition-colors py-1"
              >
                Blog
              </Link>
            </li>
            <li>
              <a
                href={hashHref("#contact")}
                onClick={() => setOpen(false)}
                className="inline-block mt-2 rounded-full bg-gold text-navy px-5 py-2.5 text-sm font-semibold"
              >
                Free Consultation
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
