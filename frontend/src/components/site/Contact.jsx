import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { SectionLabel } from "./Reveal";
import { CONTACT, SERVICES } from "../../data/content";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { full_name: "", email: "", phone: "", company: "", service: "", message: "" };

const CITY_IMG =
  "https://images.unsplash.com/photo-1583032586422-4a31c5386d9f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000";

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (Object.values(form).some((v) => !v.trim())) {
      toast.error("Please complete all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      setDone(true);
      setForm(EMPTY);
      toast.success("Inquiry sent. We'll be in touch shortly.");
    } catch (err) {
      toast.error("Something went wrong. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1300px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-stretch">
          {/* Left: info */}
          <div className="flex flex-col">
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.03] tracking-tight">
              Book your complimentary{" "}
              <span className="text-gold-dark italic">consultation.</span>
            </h2>
            <p className="mt-6 text-navy/65 text-lg leading-relaxed max-w-md">
              Tell us about your business or transaction. We&apos;ll respond with a tailored,
              fixed-fee proposal outlining scope, fees and timelines.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: Phone, label: CONTACT.phone, href: CONTACT.phoneHref, testid: "contact-phone" },
                { icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}`, testid: "contact-email" },
                { icon: MapPin, label: CONTACT.address, testid: "contact-address" },
              ].map(({ icon: Icon, label, href, testid }) => (
                <div key={label} className="flex items-center gap-4" data-testid={testid}>
                  <span className="w-11 h-11 grid place-items-center rounded-full bg-navy text-gold shrink-0">
                    <Icon size={18} />
                  </span>
                  {href ? (
                    <a href={href} className="text-navy hover:text-gold-dark transition-colors">{label}</a>
                  ) : (
                    <span className="text-navy/80">{label}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 relative flex-1 min-h-[180px] overflow-hidden rounded-sm">
              <img src={CITY_IMG} alt="Melbourne city skyline" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <span className="absolute bottom-4 left-5 text-white/90 text-sm tracking-wide">
                Melbourne, Victoria • ABN {CONTACT.abn}
              </span>
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-navy rounded-sm p-7 md:p-10 overflow-hidden flex flex-col"
          >
            <div className="grain-overlay" />
            {done ? (
              <div data-testid="contact-success" className="relative h-full min-h-[420px] flex flex-col items-center justify-center text-center">
                <CheckCircle2 size={56} className="text-gold" />
                <h3 className="mt-6 font-serif text-2xl text-white">Thank you</h3>
                <p className="mt-3 text-white/65 max-w-xs">
                  Your inquiry has been received. A BDD consultant will contact you shortly.
                </p>
                <button
                  onClick={() => setDone(false)}
                  data-testid="contact-reset"
                  className="mt-8 text-gold hover:text-gold-dark transition-colors text-sm underline underline-offset-4"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} data-testid="contact-form" className="relative space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name">
                    <Input data-testid="input-full-name" value={form.full_name} onChange={set("full_name")} placeholder="Jane Smith" className="bd-input" />
                  </Field>
                  <Field label="Email Address">
                    <Input data-testid="input-email" type="email" value={form.email} onChange={set("email")} placeholder="jane@company.com.au" className="bd-input" />
                  </Field>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Phone Number">
                    <Input data-testid="input-phone" value={form.phone} onChange={set("phone")} placeholder="04xx xxx xxx" className="bd-input" />
                  </Field>
                  <Field label="Company Name">
                    <Input data-testid="input-company" value={form.company} onChange={set("company")} placeholder="Company Pty Ltd" className="bd-input" />
                  </Field>
                </div>
                <Field label="Service Required">
                  <Select value={form.service} onValueChange={(v) => setForm((f) => ({ ...f, service: v }))}>
                    <SelectTrigger data-testid="select-service" className="bd-input h-11 text-left">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="max-h-72">
                      {SERVICES.map((s) => (
                        <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Message">
                  <Textarea data-testid="input-message" value={form.message} onChange={set("message")} rows={4} placeholder="Tell us about your business or transaction..." className="bd-input resize-none" />
                </Field>

                <button
                  type="submit"
                  data-testid="contact-submit"
                  disabled={loading}
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold text-navy px-7 py-3.5 font-semibold hover:bg-gold-dark transition-colors duration-300 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </button>
              </form>
            )}

            {!done && (
              <div className="relative mt-auto pt-10 flex flex-col items-center text-center">
                <div className="w-full h-px bg-white/10 mb-8" />
                <img
                  src="/bdd-logo.jpeg"
                  alt="Business Due Diligence Australia"
                  className="w-56 h-56 md:w-64 md:h-64 rounded-full object-cover ring-1 ring-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
                />
                <p className="mt-5 text-gold/85 text-[11px] md:text-xs tracking-[0.35em] uppercase">
                  Inspect &nbsp;•&nbsp; Analyze &nbsp;•&nbsp; Assess &nbsp;•&nbsp; Assure
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Field = ({ label, children }) => (
  <label className="block">
    <span className="block text-xs tracking-wide uppercase text-white/50 mb-2">{label}</span>
    {children}
  </label>
);
