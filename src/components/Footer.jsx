// src/components/Footer.jsx
import { Facebook, Twitter, Instagram, Linkedin, User, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <p className="text-white/60">Office Address: Ajah,
          Lekki, Eti-Osa, Lagos</p>
          <p className="mt-2 text-white/60">Email: hello@ejontechnologies.com.ng</p>
          <p className="mt-2 text-white/60">Phone: +234 800 123 4567</p>
        </div>

        {/* Uptown Market */}
        <div>
          <h3 className="font-bold text-lg mb-4">EjontechnologiesMarket</h3>
          <ul className="space-y-2 text-white/60">
            <li>Products</li>
            <li>Inverters</li>
            <li>Solar Panels</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-white/60">
            <li>Home</li>
            <li>Services</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        

{/* Newsletter Form */}

<div>
  <h3 className="font-bold text-lg mb-4">Newsletter</h3>
  <form className="flex flex-col gap-3">
    {/* Name Input */}
    <div className="relative w-full">
      <span className="absolute inset-y-0 left-3 flex items-center text-white/50">
        <User size={18} />
      </span>
      <input
        type="text"
        placeholder="Enter your name"
        className="w-full bg-white/20 pl-10 pr-4 py-3 rounded text-white/50 focus:outline-none"
      />
    </div>

    {/* Email Input */}
    <div className="relative w-full bg-white/20">
      <span className="absolute inset-y-0 left-3 flex items-center text-white/50">
        <Mail size={18} />
      </span>
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full pl-10 pr-4 py-3 rounded text-white/50 focus:outline-none"
      />
    </div>

    {/* Subscribe Button */}
    <button
      type="submit"
      className="w-full bg-primary text-white px-6 py-3 rounded uppercase font-semibold hover:bg-gray-100 hover:text-navy transition"
    >
      Subscribe
    </button>
  </form>
</div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/30 mt-8 pb-8">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-white/60">&copy; {currentYear} Ejontechnoligies. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0 text-white/60">
            <Facebook className="w-5 h-5 hover:text-gray-300 transition cursor-pointer" />
            <Twitter className="w-5 h-5 hover:text-gray-300 transition cursor-pointer" />
            <Instagram className="w-5 h-5 hover:text-gray-300 transition cursor-pointer" />
            <Linkedin className="w-5 h-5 hover:text-gray-300 transition cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
