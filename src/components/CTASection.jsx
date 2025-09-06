// src/components/CTASection.jsx
import { MessageSquare, FileText } from "lucide-react";
import BgImg from "../assets/slider1.webp"; // replace with your CTA background image

export default function CTASection() {
  return (
    <section className="relative py-24">
      {/* Background Image */}
      <img
        src={BgImg}
        alt="CTA Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-bold">
          Power Your Future with Clean Solar Energy
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200">
          Join hundreds of satisfied clients who are already saving money and
          protecting the planet with our solar solutions.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <button className="flex items-center gap-2 bg-[#FFBF00] text-black px-6 py-3 rounded-lg font-medium hover:bg-yellow-500 transition">
            <MessageSquare size={18} />
            Let’s Talk
          </button>
          <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
            <FileText size={18} />
            Get Quote
          </button>
        </div>
      </div>
    </section>
  );
}
