 import React, { useEffect, useState } from "react";
import axios from "axios";

function Gallery() {
  const API = import.meta.env.VITE_API_BASE_URL;

  const [settings, setSettings] = useState(null);
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios.get(`${API}/api/gallery-settings`).then((res) => {
      setSettings(res.data.data);
    });

    axios.get(`${API}/api/gallery/all`).then((res) => {
      setImages(res.data.data);
    });
  }, []);

  return (
    <section className="bg-[#f4f6f9] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {settings && (
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              {settings.title}
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              {settings.description}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-3xl shadow-lg group"
            >
              <img
                src={item.image}
                alt="Gallery"
                className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;