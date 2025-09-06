import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/ejonlogo.webp";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass =
    "transition relative after:content-[''] after:block after:h-[2px] after:w-0 after:bg-[#FFBF00] after:transition-all after:duration-300 hover:after:w-full";

  const activeClass = "text-[#FFBF00] after:w-full";

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md py-6"
          : "bg-transparent py-10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img src={Logo} alt="Logo" className="h-10 w-auto" />
        </NavLink>

        {/* Links */}
        <div
          className={`hidden md:flex flex-grow justify-center space-x-10 font-inter text-[16px] ${
            scrolled ? "text-gray-900" : "text-white"
          }`}
        >
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* CTA button */}
        <div className="hidden md:flex justify-end">
          <NavLink
            to="/contact"
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-[#FFBF00] text-white font-inter font-medium hover:bg-yellow-400 transition shadow-lg"
          >
            Get a Quote →
          </NavLink>
        </div>

        {/* Modern Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden relative w-8 h-8 flex flex-col justify-center items-center group`}
        >
          <span
            className={`block w-6 h-[2px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-gray-800" : "bg-white"
            } ${isOpen ? "rotate-45 translate-y-[6px]" : ""}`}
          />
          <span
            className={`block w-6 h-[2px] rounded-sm transition-all duration-300 my-[5px] ${
              scrolled ? "bg-gray-800" : "bg-white"
            } ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-[2px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-gray-800" : "bg-white"
            } ${isOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md rounded-b-lg px-6 py-4 space-y-4 font-inter text-gray-800">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `${linkClass} block ${isActive ? activeClass : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `${linkClass} block ${isActive ? activeClass : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/services"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `${linkClass} block ${isActive ? activeClass : ""}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/projects"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `${linkClass} block ${isActive ? activeClass : ""}`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `${linkClass} block ${isActive ? activeClass : ""}`
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-2 rounded-lg bg-[#FFBF00] text-white font-medium text-center hover:bg-yellow-400 transition shadow-lg"
          >
            Get a Quote
          </NavLink>
        </div>
      )}
    </nav>
  );
}
