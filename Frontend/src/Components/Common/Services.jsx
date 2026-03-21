import React, { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle2 } from "lucide-react";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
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

    fetchServices();
  }, [API]);

  if (loading) {
    return (
      <div className="bg-slate-50 py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          {[1, 2].map((i) => (
             <div key={i} className={`flex flex-col ${i % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-16 items-center`}>
               <div className="flex-1 space-y-4 w-full">
                 <div className="h-12 bg-slate-200 animate-pulse rounded-full w-3/4 mb-10" />
                 <div className="h-4 bg-slate-200 animate-pulse rounded-full" />
                 <div className="h-4 bg-slate-200 animate-pulse rounded-full" />
                 <div className="h-4 bg-slate-200 animate-pulse rounded-full w-5/6" />
                 <div className="h-4 bg-slate-200 animate-pulse rounded-full w-4/6 mt-6" />
                 <div className="h-4 bg-slate-200 animate-pulse rounded-full w-3/6" />
               </div>
               <div className="flex-1 w-full h-[400px] bg-slate-200 animate-pulse rounded-[3rem]" />
             </div>
          ))}
        </div>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="py-32 text-center text-slate-500">
        <p className="text-xl font-medium">No specialized services available at the moment.</p>
        <p className="mt-2 text-sm text-slate-400">Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto py-24 px-6 md:px-16 space-y-32">
        {services.map((service, index) => (
          <section
            key={service._id}
            className="relative group"
          >
            <div
              className={`flex flex-col-reverse lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              } items-center gap-16 lg:gap-24`}
            >
              {/* LEFT SIDE TEXT (or Right based on flex-row-reverse) */}
              <div className="flex-1 z-10 w-full">
                 {/* Subtle index number watermark */}
                 <div className="text-[120px] font-black text-slate-100/60 leading-none -ml-4 mb-4 select-none pointer-events-none">
                   0{index + 1}
                 </div>
                 
                 <div className="-mt-16 relative">
                   <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight group-hover:text-indigo-900 transition-colors">
                     {service.title}
                   </h2>

                   <div className="space-y-6">
                     {service.description1 && (
                       <p className="text-slate-600 text-lg leading-relaxed font-medium">
                         {service.description1}
                       </p>
                     )}
                     
                     {service.description2 && (
                       <div className="flex gap-4 p-6 bg-white border border-slate-100 shadow-sm rounded-2xl relative">
                          <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-1" />
                          <p className="text-slate-600 leading-relaxed text-justify">
                            {service.description2}
                          </p>
                       </div>
                     )}
                   </div>
                 </div>
              </div>

              {/* RIGHT SIDE IMAGE (or Left based on flex-row-reverse) */}
              <div className="flex-1 relative z-10 w-full">
                {service.image && (
                  <div className="relative p-2 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group-hover:-translate-y-2 transition-transform duration-500">
                    <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-[3.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="rounded-[2.5rem] w-full h-[350px] md:h-[450px] object-cover relative z-10"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Subtle Divider (hidden on last item) */}
            {index !== services.length - 1 && (
               <div className="absolute -bottom-16 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

export default Services;