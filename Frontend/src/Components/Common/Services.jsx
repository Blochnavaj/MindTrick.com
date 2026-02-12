 import React from "react";
import { assets } from "../../assets/assets";
import { servicesData } from "../../assets/assets";

function Services() {
  return (
    <div>
      {servicesData.map((service, index) => (
        <section
          key={service.id}
          className={`py-16 px-6 md:px-12 ${
            index % 2 !== 0 ? "bg-white" : ""
          }`}
        >
          <div
            className={`max-w-6xl mx-auto flex flex-col ${
              index % 2 !== 0
                ? "md:flex-row-reverse"
                : "md:flex-row"
            } items-center gap-10`}
          >
            <div className="md:w-1/2">
              <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description1}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed text-justify">
                {service.description2}
              </p>
            </div>

            <div className="md:w-1/2">
              <img
                src={assets[service.image]}
                alt={service.title}
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Services;
