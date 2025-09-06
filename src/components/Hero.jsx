import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/effect-fade";

import { FileText, MessageCircle } from "lucide-react";
import Hero1 from "../assets/slider1.webp";
import Hero2 from "../assets/slide2.webp";
import Hero3 from "../assets/slider3.webp";
import Hero4 from "../assets/slider4.webp";

export default function HeroSlider() {
  const slides = [
    {
      id: 1,
      image: Hero1,
      title: "Power Your Life with Solar Energy",
      desc: "Clean, reliable, and affordable solar solutions for homes and businesses.",
    },
    {
      id: 2,
      image: Hero2,
      title: "Sustainable Energy for a Brighter Future",
      desc: "Join the green revolution and save on your electricity bills.",
    },
    {
      id: 3,
      image: Hero3,
      title: "Smart Solar Solutions for Every Need",
      desc: "From homes to industries, we’ve got you covered.",
    },
    {
        id: 4,
        image: Hero4,
        title: "Smart Solar Solutions for Every Need",
        desc: "From homes to industries, we’ve got you covered.",
      },
  ];

  return (
    <section className="relative w-full h-screen">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-screen">
              {/* Background Image with Zoom Effect */}
              <motion.img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 5, ease: "easeInOut" }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50" />

              {/* Text Content */}
              <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col items-center justify-center px-6 text-center text-white">
                <motion.h1
                  className="text-4xl md:text-6xl font-headings font-bold leading-tight max-w-3xl"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  className="mt-4 text-lg md:text-xl max-w-2xl text-gray-200"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                >
                  {slide.desc}
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="mt-8 flex flex-col sm:flex-row gap-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  <a
                    href="/contact"
                    className="flex items-center gap-2 px-6 py-3 bg-[#FFBF00] hover:bg-yellow-400 text-black font-semibold rounded-lg shadow-lg transition"
                  >
                    <FileText size={18} />
                    Get a Quote
                  </a>
                  <a
                    href="/contact"
                    className="flex items-center gap-2 px-6 py-3 bg-white/20 border border-white hover:bg-white/30 text-white font-medium rounded-lg shadow-lg transition"
                  >
                    <MessageCircle size={18} />
                    Let’s Talk
                  </a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
