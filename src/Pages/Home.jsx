// src/pages/Home.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import CounterSection from "../components/CounterSection";
import AboutSection from "../components/AboutSection";
import ServiceSection from "../components/ServiceSection";
import ProjectSection from "../components/ProjectSection";
import CTASection from "../components/CTASection";
import PartnersSection from "../components/Partners";
import WhatsAppButton from "../components/WhatsappButton";

export default function Home() { // ✅ default export
  return (
    <>
      <Navbar />
      <Hero/>
      <CounterSection/>
      <AboutSection/>
      <ServiceSection/>
      <ProjectSection/>
      <PartnersSection/>
      <WhatsAppButton/>
      <CTASection/>
      <Footer />
    </>
  );
}
