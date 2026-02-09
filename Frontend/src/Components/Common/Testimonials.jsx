 import React from "react";
import { assets } from "../../assets/assets";

const stats = [
  {
    img: assets.testi4,
    title: "5 Minutes",
    desc: "Average session waiting time",
  },
  {
    img: assets.testi1,
    title: "500+",
    desc: "Clients covered through our services / Happy Users",
  },
  {
    img: assets.testi3,
    title: "10000+",
    desc: "Telecounseling sessions completed successfully",
  },
  {
    img: assets.testi2,
    title: "97%",
    desc: "Clients rated our services 5 stars",
  },
];

function Testimonials() {
  return (
    <section className="w-full   py-14 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
          Testimonials
        </h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-12 h-12 object-contain"
              />
              <h2 className="text-xl font-semibold text-black">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed max-w-[220px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
