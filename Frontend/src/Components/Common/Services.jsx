 import React, { useEffect, useState } from "react";
import axios from "axios";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API}/api/services/all`);
      setServices(res.data.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-lg text-gray-600">Loading services...</p>
      </div>
    );
  }

  return (
    <div>
      {services.map((service, index) => (
        <section
          key={service._id}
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
            {/* LEFT SIDE TEXT */}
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

            {/* RIGHT SIDE IMAGE */}
            <div className="md:w-1/2">
              <img
                src={service.image}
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