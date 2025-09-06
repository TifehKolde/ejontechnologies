// src/components/WhatsAppButton.jsx
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phoneNumber = "+2348001234567"; // 👉 replace with your WhatsApp number
  const message = "Hello! I am interested in your properties.";
  const url = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full shadow-lg z-50 transition-all duration-500 ease-in-out hover:bg-light hover:scale-105 hover:shadow-xl ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      <FaWhatsapp className="w-6 h-6" />
      <span className="font-medium">Chat Us </span>
    </a>
  );
}
