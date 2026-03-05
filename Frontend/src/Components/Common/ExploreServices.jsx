import React, { useEffect, useState } from "react";
import axios from "axios";

function ExploreServices() {
  const [services, setServices] = useState([]);
  const API = `${import.meta.env.VITE_API_BASE_URL}/api/services`;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get(API);
        setServices(res.data);
      } catch (error) {
        console.error("Failed to fetch services", error);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="bg-[#f5fbff] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Explore Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service) => (
            <div
              key={service._id}
              className="group bg-white rounded-2xl p-6 text-center shadow-sm
              hover:shadow-xl transition-all duration-300
              hover:-translate-y-2 cursor-pointer relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100
                transition duration-300 bg-gradient-to-br
                from-blue-50 to-cyan-50"
              />

              <div className="relative z-10 flex justify-center mb-4">
                <div
                  className="w-14 h-14 rounded-full bg-blue-100
                  flex items-center justify-center
                  group-hover:scale-110 transition-transform duration-300"
                >
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="w-7 h-7 object-contain"
                  />
                </div>
              </div>

              <p className="relative z-10 text-sm font-medium text-gray-700 leading-snug">
                {service.title}
              </p>

              <div
                className="absolute bottom-0 left-0 h-[3px] w-0
                bg-blue-600 group-hover:w-full transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreServices;
