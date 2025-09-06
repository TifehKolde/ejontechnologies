// src/pages/Projects.jsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTASection from "../components/CTASection";
import {
  ArrowRight,
  Home as HomeIcon,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/thumbs";

import "react-image-lightbox/style.css";
import Lightbox from "react-image-lightbox";

import Project1 from "../assets/project.webp";
import Project2 from "../assets/project.webp";
import Project3 from "../assets/project.webp";
import Project4 from "../assets/project.webp";

export default function Projects() {
  const projects = [
    {
      id: 1,
      type: "Residential",
      title: "Residential Rooftop Solar",
      desc: "A Lagos residence now runs fully on solar with reduced bills and improved reliability.",
      location: "Lagos, Nigeria",
      media: [
        { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
        { type: "image", src: Project1 },
        { type: "image", src: Project2 },
      ],
    },
    {
      id: 2,
      type: "Commercial",
      title: "Commercial Office Solar",
      desc: "An Abuja office complex with 24/7 solar backup, reducing generator usage drastically.",
      location: "Abuja, Nigeria",
      media: [
        { type: "video", src: "https://www.w3schools.com/html/movie.mp4" },
        { type: "image", src: Project3 },
        { type: "image", src: Project4 },
      ],
    },
    {
      id: 3,
      type: "Industrial",
      title: "Industrial Solar Plant",
      desc: "Kano industry powered with large-scale solar plant supporting heavy machinery.",
      location: "Kano, Nigeria",
      media: [
        { type: "image", src: Project2 },
        { type: "image", src: Project3 },
      ],
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Industrial"];
  const [activeFilter, setActiveFilter] = useState("All");
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxMedia, setLightboxMedia] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex flex-col justify-center items-center text-center">
        <img
          src={Project1}
          alt="Projects Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            Our Projects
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
            <span className="text-[#FFBF00] font-medium">Projects</span>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <div className="py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full border font-medium transition ${
                activeFilter === cat
                  ? "bg-[#FFBF00] text-black border-[#FFBF00]"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                idx % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Media */}
              <div className="w-full">
                <Swiper
                  spaceBetween={10}
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[Thumbs]}
                  className="h-[250px] sm:h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg"
                >
                  {project.media.map((m, i) => (
                    <SwiperSlide key={i}>
                      {m.type === "video" ? (
                        <video
                          controls
                          src={m.src}
                          className="w-full h-full object-cover cursor-pointer"
                          onClick={() => {
                            setLightboxMedia(project.media);
                            setLightboxIndex(i);
                            setLightboxOpen(true);
                          }}
                        />
                      ) : (
                        <img
                          src={m.src}
                          alt={project.title}
                          className="w-full h-full object-cover cursor-pointer"
                          onClick={() => {
                            setLightboxMedia(project.media);
                            setLightboxIndex(i);
                            setLightboxOpen(true);
                          }}
                        />
                      )}
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Thumbnails */}
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={10}
                  slidesPerView={3}
                  freeMode
                  watchSlidesProgress
                  className="mt-4 h-[70px] sm:h-[90px]"
                >
                  {project.media.map((m, i) => (
                    <SwiperSlide key={i}>
                      {m.type === "video" ? (
                        <video
                          src={m.src}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <img
                          src={m.src}
                          alt={`thumb-${i}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      )}
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin size={16} className="text-[#FFBF00]" />
                  {project.location}
                </div>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {project.title}
                </h2>
                <p className="mt-4 text-gray-600 leading-relaxed text-lg">
                  {project.desc}
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#FFBF00] text-black font-medium rounded-lg shadow hover:bg-[#e6ac00] transition"
                >
                  Request Similar Project <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          mainSrc={lightboxMedia[lightboxIndex].src}
          nextSrc={
            lightboxMedia[(lightboxIndex + 1) % lightboxMedia.length]?.src
          }
          prevSrc={
            lightboxMedia[
              (lightboxIndex + lightboxMedia.length - 1) %
                lightboxMedia.length
            ]?.src
          }
          onCloseRequest={() => setLightboxOpen(false)}
          onMovePrevRequest={() =>
            setLightboxIndex(
              (lightboxIndex + lightboxMedia.length - 1) %
                lightboxMedia.length
            )
          }
          onMoveNextRequest={() =>
            setLightboxIndex((lightboxIndex + 1) % lightboxMedia.length)
          }
        />
      )}
    </>
  );
}
