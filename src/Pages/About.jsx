// src/pages/AboutSection.jsx
import AboutImg from "../assets/about.webp"; 
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { Home as HomeIcon, ChevronRight } from "lucide-react";
import Project1 from "../assets/project.webp";

export default function AboutSection() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex flex-col justify-center items-center text-center">
        <img
          src={Project1}
          alt="About Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            About Us
          </h1>
          <p className="mt-4 max-w-2xl text-gray-200 text-lg mx-auto">
            Discover how we’ve powered homes, businesses, and industries with
            clean solar energy.
          </p>
          {/* Breadcrumb */}
          <div className="mt-6 flex justify-center items-center gap-2 text-gray-300 text-sm">
            <Link to="/" className="flex items-center gap-1 hover:text-white">
              <HomeIcon size={16} /> Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#FFBF00] font-medium">About Us</span>
          </div>
        </div>
      </section>

      {/* First Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Who We Are
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Uptownpro Homes Ltd is committed to delivering premium real
                estate services, offering our clients trusted investment
                opportunities across prime locations.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed">
                To make property ownership seamless by providing transparent,
                innovative, and customer-first solutions that build wealth and
                security for generations.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img
              src={AboutImg}
              alt="About Uptownpro Homes"
              className="rounded-2xl w-full h-[500px] object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div>
            <img
              src={AboutImg}
              alt="Our Vision"
              className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our Vision
              </h2>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted real estate partner in Africa, known for
                transforming lives through innovative housing solutions and
                sustainable communities.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Our Values
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Integrity, excellence, and customer focus drive every decision
                we make. We believe in building long-term relationships founded
                on trust and transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
