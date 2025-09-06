// src/pages/Services.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowRight, Home as HomeIcon, ChevronRight } from "lucide-react";
import CTASection from "../components/CTASection";
import { Link } from "react-router-dom";
import ServiceImg from "../assets/service.webp";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Residential Solar Installation",
      desc: "Transform your home with affordable, reliable, and sustainable solar power. We provide rooftop panels, hybrid inverter systems, and backup storage tailored to your lifestyle.",
      image: ServiceImg,
    },
    {
      id: 2,
      title: "Commercial & Industrial Solar",
      desc: "Cut long-term costs and power your operations sustainably. We design and implement scalable solar solutions for offices, schools, factories, and large facilities.",
      image: ServiceImg,
    },
    {
      id: 3,
      title: "Solar Maintenance & Servicing",
      desc: "Keep your solar systems working at peak performance. From professional cleaning to inverter repairs, we ensure maximum efficiency and longer lifespan for your panels.",
      image: ServiceImg,
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section with Breadcrumb */}
      <section className="relative h-[55vh] flex flex-col justify-center items-center text-center">
        <img
          src={ServiceImg}
          alt="Services Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-snug">
            Powering Your Future With Solar
          </h1>
          <p className="mt-4 max-w-2xl text-gray-200 text-lg mx-auto">
            Explore our services designed to deliver reliable, cost-effective,
            and sustainable solar solutions for homes and businesses.
          </p>

          {/* Breadcrumb */}
          <div className="mt-6 flex justify-center items-center gap-2 text-gray-300 text-sm">
            <Link to="/" className="flex items-center gap-1 hover:text-white">
              <HomeIcon size={16} /> Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#FFBF00] font-medium">Services</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50 px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
          Our Core Services
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          Whether you’re a homeowner, business owner, or large enterprise, our
          tailored solar services ensure that you get the most out of clean,
          renewable energy.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden rounded-t-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-6 flex flex-col">
                <h3 className="text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">
                  {service.desc}
                </p>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center justify-start gap-2 text-[#FFBF00] font-medium hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </>
  );
}
