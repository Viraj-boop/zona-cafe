import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { LanguageProvider } from "@/context/LanguageContext";

const Index = () => (
  <LanguageProvider>
    <Navbar />
    <Hero />
    <MenuSection />
    <About />
    <WhyChooseUs />
    <Gallery />
    <Testimonials />
    <Contact />
    <Footer />
    <FloatingWhatsApp />
  </LanguageProvider>
);

export default Index;
