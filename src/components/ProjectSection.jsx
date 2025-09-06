// src/components/ProjectSection.jsx
import Project1 from "../assets/project.webp";
import Project2 from "../assets/project.webp";
import Project3 from "../assets/project.webp";
import Project4 from "../assets/project.webp";
import Project5 from "../assets/project.webp";
import Project6 from "../assets/project.webp";

export default function ProjectSection() {
  const projects = [
    {
      id: 1,
      title: "Residential Rooftop Solar",
      desc: "Lagos, Nigeria",
      image: Project1,
    },
    {
      id: 2,
      title: "Commercial Office Solar",
      desc: "Abuja, Nigeria",
      image: Project2,
    },
    {
      id: 3,
      title: "Industrial Solar Plant",
      desc: "Kano, Nigeria",
      image: Project3,
    },
    {
      id: 4,
      title: "Hospital Solar Backup",
      desc: "Ibadan, Nigeria",
      image: Project4,
    },
    {
      id: 5,
      title: "School Solar Power",
      desc: "Port Harcourt, Nigeria",
      image: Project5,
    },
    {
      id: 6,
      title: "Solar Farm Installation",
      desc: "Kaduna, Nigeria",
      image: Project6,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Subheading */}
        <p className="text-[#FFBF00] uppercase font-semibold tracking-wider">
          Projects
        </p>

        {/* Heading */}
        <h2 className="mt-2 text-3xl md:text-5xl font-bold font-headings text-gray-900">
          Our Recent Installations
        </h2>

        {/* Paragraph */}
        <p className="mt-4 max-w-3xl mx-auto text-gray-600 text-lg">
          Explore some of our successful solar energy projects across different
          sectors, powering homes, businesses, and industries.
        </p>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative h-[350px] rounded-lg overflow-hidden group shadow-md"
            >
              {/* Background Image */}
              <img
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

              {/* Text Content */}
              <div className="absolute bottom-0 p-6 text-left">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-gray-300 text-sm">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
