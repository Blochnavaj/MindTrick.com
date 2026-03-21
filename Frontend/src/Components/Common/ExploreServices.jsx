import React, { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight, Sparkles } from "lucide-react";

function ExploreServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const API = `${import.meta.env.VITE_API_BASE_URL}/api/services`;

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get(API);
        setServices(res.data);
      } catch (error) {
        console.error("Failed to fetch services", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="bg-slate-50 py-24 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-50/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Areas of Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Explore Our Services
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-medium">
            Compassionate, specialized care designed to meet you wherever you are on your healing journey.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-8 text-center animate-pulse border border-slate-100 shadow-sm">
                <div className="w-16 h-16 bg-slate-200 rounded-2xl mx-auto mb-6 rotate-3" />
                <div className="h-4 bg-slate-200 rounded-full w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 gap-y-10 group/grid">
            {services.map((service, idx) => (
              <div
                key={service._id}
                className="group flex flex-col items-center p-6 bg-white rounded-3xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(6,81,237,0.15)] transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden border border-slate-100"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Subtle Hover Glow behind icon */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-24 bg-indigo-300/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative z-10 mb-6 mt-2">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-100/50 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 ease-out">
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-10 h-10 object-contain drop-shadow-sm"
                    />
                  </div>
                </div>

                <h3 className="relative z-10 text-[15px] font-bold text-slate-800 leading-snug text-center mb-4 px-2 group-hover:text-indigo-600 transition-colors">
                  {service.title}
                </h3>

                <div className="mt-auto opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                   <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-md">
                     <ArrowRight className="w-4 h-4" />
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ExploreServices;
