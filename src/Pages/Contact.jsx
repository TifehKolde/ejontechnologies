// src/pages/ContactUs.jsx
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { Home as HomeIcon, ChevronRight } from "lucide-react";
import Project1 from "../assets/project.webp";  

export default function ContactUs() {
  return (
    <>
    <Navbar/>
        {/* Hero */}
        <section className="relative h-[50vh] flex flex-col justify-center items-center text-center">
        <img
          src={Project1}
          alt="Projects Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
           Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-gray-200 text-lg mx-auto">
            Discover how we’ve powered homes, businesses, and industries with
            clean solar energy.
          </p>
          <div className="mt-6 flex justify-center items-center gap-2 text-gray-300 text-sm">
            <Link to="/" className="flex items-center gap-1 hover:text-white">
              <HomeIcon size={16} /> Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#FFBF00] font-medium">Contact Us</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-5 rounded-3xl shadow-xl overflow-hidden bg-gray-50">
          {/* Left Section */}
          <div className="bg-navy text-white p-8 sm:p-14 md:col-span-2 flex flex-col justify-center space-y-12 relative">
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

            {/* Heading + Intro */}
            <div className="space-y-5 relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold">Get In Touch</h2>
              <p className="text-gray-200 text-base leading-relaxed">
                We’d love to hear from you. Whether you have a question, feedback, 
                or need support, feel free to reach out through any of the channels below.
              </p>
            </div>

            {/* Chat with us */}
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                <h3 className="text-lg sm:text-xl font-semibold">Chat With Us</h3>
              </div>
              <div className="ml-10 sm:ml-12">
                <p className="text-gray-200 text-sm pb-2 sm:pb-4">
                  Our friendly team is here to help.
                </p>
                <p className="font-medium text-base sm:text-lg">
                  hello@ejontechnologies.com.ng
                </p>
              </div>
            </div>

            {/* Office Address */}
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                <h3 className="text-lg sm:text-xl font-semibold">Office Address</h3>
              </div>
              <div className="ml-10 sm:ml-12">
                <p className="text-gray-200 text-sm pb-2 sm:pb-4">
                  Come say hello at our office HQ.
                </p>
                <p className="text-gray-200 font-semibold text-base sm:text-lg">
                   Ajah, Lekki, Eti-Osa, Lagos
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                <h3 className="text-lg sm:text-xl font-semibold">Phone Number</h3>
              </div>
              <div className="ml-10 sm:ml-12">
                <p className="text-gray-200 text-sm pb-2 sm:pb-4">
                  Mon-Fri from 8am to 5pm.
                </p>
                <p className="text-gray-200 font-semibold text-base sm:text-lg">
                  +234 801 234 5678
                </p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="bg-white p-8 sm:p-14 md:col-span-3 flex flex-col justify-center">
            {/* Heading + Intro */}
            <div className="mb-8 sm:mb-10 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Send Us a Message
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Fill out the form below and our team will get back to you as soon 
                as possible. We’re here to assist with all your inquiries.
              </p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              {/* Email (Full width) */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              {/* Phone (Full width) */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+234 801 234 5678"
                  className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
                ></textarea>
              </div>

              {/* Submit */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 sm:py-4 rounded-xl font-semibold text-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
