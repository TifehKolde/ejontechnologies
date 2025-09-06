// src/components/ServiceSection.jsx
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ServiceImg1 from "../assets/service.webp"; 
import ServiceImg2 from "../assets/service.webp";
import ServiceImg3 from "../assets/service.webp";

export default function ServiceSection() {
  const services = [
    {
      id: 1,
      title: "Residential Solar Systems",
      desc: "Power your home with clean and affordable solar energy tailored to your needs.",
      image: ServiceImg1,
      link: "/services/residential-solar",
    },
    {
      id: 2,
      title: "Commercial Solar Solutions",
      desc: "Reduce energy costs and improve efficiency with solar systems for your business.",
      image: ServiceImg2,
      link: "/services/commercial-solar",
    },
    {
      id: 3,
      title: "Solar Maintenance & Support",
      desc: "Ensure long-term performance with professional maintenance and support services.",
      image: ServiceImg3,
      link: "/services/maintenance",
    },
  ];

  return (
    <section className="py-20 bg-primary/10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Subheading */}
        <p className="text-[#FFBF00] uppercase font-semibold tracking-wider">
          Our Services
        </p>

        {/* Heading */}
        <h2 className="mt-2 text-3xl md:text-5xl font-bold font-headings text-gray-900">
          What We Offer
        </h2>

        {/* Paragraph */}
        <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-lg">
          We provide a wide range of solar energy solutions to meet your unique
          needs, whether at home, in business, or for industrial use.
        </p>

        {/* Service Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col rounded overflow-hidden shadow-lg bg-white"
            >
              {/* Upper Part */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 text-left">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-gray-600 text-sm text-left">{service.desc}</p>
                </div>
                <Link
                  to={service.link}
                  className="mt-6 inline-flex items-center  underline gap-2 text-[#FFBF00] font-semibold hover:underline"
                >
                  Learn More <ArrowRight size={18} />
                </Link>
              </div>

              {/* Lower Part - Image */}
              <div className="h-72">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
