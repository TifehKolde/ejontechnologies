// src/components/PartnersSection.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules"; // ✅ Correct import for v10+
import Partner1 from "../assets/felicity.webp";
import Partner2 from "../assets/Logo.png";
import Partner3 from "../assets/Logo.png";
import Partner4 from "../assets/Logo.png";
import Partner5 from "../assets/Logo.png";

export default function PartnersSection() {
  const partners = [Partner1, Partner2, Partner3, Partner4, Partner5];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-3xl font-raleway font-bold text-gray-900 text-center mb-10">
          Our Partners
        </h2>

        {/* Carousel */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
        >
          {partners.map((logo, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <div className="flex items-center justify-center transition">
                <img src={logo} alt={`Partner ${index + 1}`} className="h-20 object-contain" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
