// src/components/AboutSection.jsx
import { Link } from "react-router-dom";
import AboutImg from "../assets/about.webp"; // replace with your image

export default function AboutSection() {
  const cards = [
    {
      id: 1,
      title: "Innovative Solar Solutions",
      desc: "We design and implement cutting-edge solar systems tailored to your needs.",
      image: AboutImg,
      link: "/services/innovative-solutions",
    },
    {
      id: 2,
      title: "Trusted Expertise",
      desc: "With years of experience, we deliver reliable and sustainable energy solutions.",
      image: AboutImg,
      link: "/services/trusted-expertise",
    },
    {
      id: 3,
      title: "Global Impact",
      desc: "Our solar projects are powering homes and businesses across countries.",
      image: AboutImg,
      link: "/services/global-impact",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Subheading */}
        <p className="text-[#FFBF00] uppercase font-semibold tracking-wider">
          About Us
        </p>

        {/* Heading */}
        <h2 className="mt-2 text-3xl md:text-5xl font-bold font-headings text-gray-900">
          Driving the Future with Solar Power
        </h2>

        {/* Paragraph */}
        <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-lg">
          At SolarX, we are committed to delivering sustainable and affordable
          solar energy solutions that empower communities, reduce costs, and
          protect our planet.
        </p>

        {/* Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.id}
              to={card.link}
              className="relative h-[450px] rounded-lg overflow-hidden shadow-lg group block"
            >
              {/* Background Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient Overlay at Bottom */}
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white text-left">
                  {card.title}
                </h3>
                <p className="mt-2 text-gray-200 text-sm text-left">{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
