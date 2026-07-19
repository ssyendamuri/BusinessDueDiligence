import Navbar from "../components/site/Navbar";
import Hero from "../components/site/Hero";
import EditorialMarquee from "../components/site/EditorialMarquee";
import About from "../components/site/About";
import Services from "../components/site/Services";
import WhyChoose from "../components/site/WhyChoose";
import Process from "../components/site/Process";
import Faqs from "../components/site/Faqs";
import Contact from "../components/site/Contact";
import Footer from "../components/site/Footer";
import ScrollToTop from "../components/site/ScrollToTop";
import useLenis from "../hooks/useLenis";

export default function Home() {
  useLenis();
  return (
    <div data-testid="home-page" className="bg-cream">
      <Navbar />
      <main>
        <Hero />
        <EditorialMarquee />
        <About />
        <Services />
        <WhyChoose />
        <Process />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
