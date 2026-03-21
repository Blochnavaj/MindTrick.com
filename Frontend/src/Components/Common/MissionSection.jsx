import React, { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

function MissionSection() {
  const API = import.meta.env.VITE_API_BASE_URL;
  const [mission, setMission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMission = async () => {
      try {
        const { data } = await axios.get(`${API}/api/mission`);
        setMission(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMission();
  }, [API]);

  if (loading) {
    return (
      <section className="py-24 px-6 relative overflow-hidden bg-white">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="w-1/2 h-8 bg-slate-100 animate-pulse rounded-full mb-6"></div>
          <div className="w-3/4 h-32 bg-slate-100 animate-pulse rounded-3xl mb-16"></div>
          <div className="flex gap-6 w-full">
            <div className="flex-1 h-80 bg-slate-100 animate-pulse rounded-[2rem]"></div>
            <div className="flex-1 h-[400px] bg-slate-200 animate-pulse rounded-[2rem] mt-12"></div>
            <div className="flex-1 h-80 bg-slate-100 animate-pulse rounded-[2rem]"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!mission) return null;

  return (
    <section className="py-24 px-6 md:px-16 bg-white relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50/60 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-pink-50/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading Segment */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-6 shadow-sm border border-indigo-100/50">
            <Heart className="w-3.5 h-3.5 text-pink-500" />
            Our Core Mission
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
            {mission.title}
          </h1>

          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            {mission.description}
          </p>
        </div>

        {/* Parallax / Staggered Images Section */}
        <div className="relative max-w-6xl mx-auto mt-10">
          {/* Faint background grid or pattern can go here */}
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-8">
            {mission.images?.slice(0, 3).map((img, index) => (
              <div
                key={index}
                className={`w-full md:w-1/3 group relative outline-none ${
                   index === 1 ? "md:translate-y-12 z-10" : "z-0"
                }`}
              >
                <div className={`overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-xl transition-all duration-700 ease-out 
                  ${index === 1 ? "shadow-indigo-900/10 hover:shadow-indigo-900/20" : "shadow-slate-900/5 hover:shadow-slate-900/15"} 
                  hover:-translate-y-2`}
                >
                  <img
                    src={img}
                    alt={`Mission vision ${index + 1}`}
                    className={`w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 ${
                      index === 1 ? "h-[450px]" : "h-[380px]"
                    }`}
                  />
                  {/* Overlay shadow for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem] pointer-events-none" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default MissionSection;