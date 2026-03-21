import React, { useEffect, useState } from "react";
import axios from "axios";
import { Image as ImageIcon, Maximize2, Sparkles } from "lucide-react";

function Gallery() {
  const API = import.meta.env.VITE_API_BASE_URL;

  const [settings, setSettings] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/api/gallery-settings`),
      axios.get(`${API}/api/gallery/all`)
    ]).then(([settingsRes, imagesRes]) => {
      setSettings(settingsRes.data?.data);
      setImages(imagesRes.data?.data || []);
    }).catch(error => {
      console.error("Failed to load gallery data", error);
    }).finally(() => {
      setLoading(false);
    });
  }, [API]);

  return (
    <section className="bg-slate-50 py-24 px-6 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-1/3 h-[500px] bg-gradient-to-l from-indigo-50/50 to-transparent blur-3xl rounded-full opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Area */}
        {settings ? (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Our Spaces
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              {settings.title || "Inside the Clinic"}
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              {settings.description || "Take a look at our calm and comforting environment designed for your healing and peace of mind."}
            </p>
          </div>
        ) : (
          <div className="text-center max-w-3xl mx-auto mb-16 animate-pulse">
            <div className="w-24 h-6 bg-indigo-100 rounded-full mx-auto mb-4" />
            <div className="w-3/4 h-12 bg-slate-200 rounded-2xl mx-auto mb-6" />
            <div className="w-full h-16 bg-slate-100 rounded-2xl mx-auto" />
          </div>
        )}

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-slate-200 rounded-3xl h-[350px] animate-pulse flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-slate-300" />
              </div>
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center shadow-sm max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ImageIcon className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No photos yet</h3>
            <p className="text-slate-500 font-medium">Check back soon for new photos of our clinic and team.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
            {images.map((item, idx) => (
              <div
                key={item._id}
                className="group relative overflow-hidden rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 cursor-pointer bg-slate-900"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Main Image */}
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt="Clinic space"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                </div>

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Animated Centered Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/40 shadow-xl">
                    <Maximize2 className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Text (Optional depending on if the backend sends captions, right now it doesn't, so just an aesthetic touch) */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                   <p className="text-white font-medium text-sm drop-shadow-md">
                     Mind Trick Clinic
                   </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Gallery;