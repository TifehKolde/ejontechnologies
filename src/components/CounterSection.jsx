// src/components/CounterSection.jsx
import { useEffect, useState } from "react";
import CountUp from "react-countup";

const stats = [
  { id: 1, label: "Years Of Experience", value: 12 },
  { id: 2, label: "Countries Served", value: 8 },
  { id: 3, label: "Successful Installations", value: 250 },
  { id: 4, label: "Professional Workers", value: 100 },
];

export default function CounterSection() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("counter-section");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setInView(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="counter-section"
      className="py-20 bg-primary/10 relative z-20"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((stat) => (
          <div key={stat.id}>
            <h2 className="text-4xl md:text-5xl font-bold text-navy">
              {inView ? (
                <CountUp end={stat.value} duration={3} />
              ) : (
                "0"
              )}
              +
            </h2>
            <p className="mt-2 text-gray-700 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
