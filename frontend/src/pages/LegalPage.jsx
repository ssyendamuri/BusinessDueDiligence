import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CONTACT } from "../data/content";

export default function LegalPage({ title, intro, sections }) {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-navy text-white">
        <div className="max-w-[900px] mx-auto px-5 md:px-10 pt-28 pb-16">
          <Link to="/" data-testid="legal-back" className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors text-sm mb-8">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight">{title}</h1>
          <p className="mt-5 text-white/65 max-w-2xl leading-relaxed">{intro}</p>
        </div>
      </div>

      <div className="max-w-[900px] mx-auto px-5 md:px-10 py-16">
        <div className="space-y-10">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-serif text-2xl text-navy mb-3">{s.h}</h2>
              <p className="text-navy/70 leading-relaxed whitespace-pre-line">{s.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-8 border-t border-navy/10 text-navy/60 text-sm">
          <p>Business Due Diligence Pty Ltd · ABN {CONTACT.abn}</p>
          <p className="mt-1">{CONTACT.address} · {CONTACT.email} · {CONTACT.phone}</p>
        </div>
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Business Due Diligence Pty Ltd is committed to protecting your privacy in accordance with the Australian Privacy Act 1988 (Cth) and the Australian Privacy Principles."
      sections={[
        { h: "Information We Collect", p: "We collect personal information you provide through our inquiry forms, including your name, email address, phone number, company name and the details of your enquiry. We may also collect information necessary to deliver our due diligence services." },
        { h: "How We Use Your Information", p: "Your information is used to respond to enquiries, provide our professional services, prepare proposals, communicate with you, and meet our legal and professional obligations. We do not sell your personal information." },
        { h: "Confidentiality", p: "All information received during an engagement is treated as strictly confidential and managed in accordance with professional standards. A Non-Disclosure Agreement is signed before commencing work." },
        { h: "Data Security", p: "We take reasonable steps to protect your personal information from misuse, interference, loss, unauthorised access, modification or disclosure. Information is stored securely and access is restricted to authorised personnel." },
        { h: "Cookies & Analytics", p: "Our website may use cookies and analytics tools to understand how visitors use the site and to improve our services. You can control cookies through your browser settings." },
        { h: "Access & Correction", p: "You may request access to, or correction of, the personal information we hold about you by contacting us at info@businessduediligence.com.au." },
      ]}
    />
  );
}

export function Disclaimer() {
  return (
    <LegalPage
      title="Disclaimer"
      intro="The information provided by Business Due Diligence Pty Ltd (BDD) is intended to support informed decision-making and does not constitute legal, tax, financial or investment advice."
      sections={[
        { h: "Professional Services Disclaimer", p: "Our due diligence reports are prepared based on information available at the time of the engagement and the agreed scope of work. Findings are provided to assist clients in their decision-making; the final investment or transaction decision always remains with the client." },
        { h: "No Legal, Tax or Financial Advice", p: "BDD does not provide legal, taxation, accounting or financial product advice. Clients should obtain independent legal, tax and financial advice from appropriately licensed professionals before making any decision." },
        { h: "Accuracy of Information", p: "Our assessments rely on documentation, interviews and information provided by third parties. While we apply professional care and diligence, we cannot guarantee the accuracy or completeness of information supplied by others." },
        { h: "Third-Party Services", p: "Where we facilitate sourcing, third-party manufacturing, import/export or supplier introductions, BDD acts as a facilitator and does not warrant the performance of any third party. Engagements with third parties are entered into at the client's own discretion and risk." },
        { h: "Limitation of Liability", p: "To the extent permitted by law, BDD's liability is limited to the fees paid for the relevant engagement. BDD is not liable for any indirect or consequential loss arising from the use of our reports or services." },
      ]}
    />
  );
}
