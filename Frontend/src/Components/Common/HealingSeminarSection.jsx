import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

const API = import.meta.env.VITE_API_BASE_URL;

function HealingSeminarSection() {
  const [topSection, setTopSection] = useState(null);
  const [bottomSection, setBottomSection] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const { data } = await axios.get(`${API}/api/healing-section`);
        
        const top = data.find(sec => sec.sectionType === "top");
        const bottom = data.find(sec => sec.sectionType === "bottom");

        setTopSection(top);
        setBottomSection(bottom);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  if (loading) {
    return (
      <section className="bg-slate-50 py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
           <div className="flex flex-col lg:flex-row gap-16">
             <div className="flex-1 space-y-4">
               <div className="h-12 bg-slate-200 animate-pulse rounded-full w-3/4 mb-10" />
               <div className="h-4 bg-slate-200 animate-pulse rounded-full" />
               <div className="h-4 bg-slate-200 animate-pulse rounded-full" />
               <div className="h-4 bg-slate-200 animate-pulse rounded-full w-5/6" />
             </div>
             <div className="flex-1 h-[400px] bg-slate-200 animate-pulse rounded-[3rem]" />
           </div>
        </div>
      </section>
    );
  }

  if (!topSection || !bottomSection) return null;

  return (
    <section className="bg-slate-50 relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-40 left-0 w-full h-[800px] bg-gradient-to-b from-transparent via-indigo-50/40 to-transparent pointer-events-none" />

      {/* ================= TOP SECTION ================= */}
      <div className="py-24 px-6 md:px-16 border-b border-slate-100/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          <div className="lg:w-1/2 flex flex-col items-start z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
              {topSection.title}
            </h2>

            <div className="space-y-6">
              {topSection.paragraphs?.map((para, index) => (
                <p
                  key={index}
                  className="text-slate-600 text-lg leading-relaxed font-medium"
                >
                  {para}
                </p>
              ))}
            </div>

            {topSection.buttonText && (
              <button
                onClick={() => navigate(topSection.buttonLink || "/")}
                className="mt-10 group flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/20 hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-indigo-100"
              >
                {topSection.buttonText}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          <div className="lg:w-1/2 relative z-10 w-full">
            {topSection.image && (
              <div className="relative p-2 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 rounded-[3.5rem] blur-lg group-hover:blur-xl transition-all opacity-0 group-hover:opacity-100" />
                <img
                  src={topSection.image}
                  alt={topSection.title}
                  className="rounded-[2.5rem] w-full h-auto object-cover relative z-10 max-h-[600px]"
                />
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-20">

          <div className="lg:w-1/2 relative z-10 w-full">
            {bottomSection.image && (
              <div className="relative p-2 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-[3.5rem] blur-lg group-hover:blur-xl transition-all opacity-0 group-hover:opacity-100" />
                <img
                  src={bottomSection.image}
                  alt={bottomSection.title}
                  className="rounded-[2.5rem] w-full h-auto object-cover relative z-10 max-h-[600px]"
                />
              </div>
            )}
          </div>

          <div className="lg:w-1/2 flex flex-col items-start z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
              {bottomSection.title}
            </h2>

            <div className="space-y-6 relative">
              {bottomSection.paragraphs?.slice(0, showMore ? bottomSection.paragraphs.length : 2)
                .map((para, index) => (
                  <p
                    key={index}
                    className="text-slate-600 text-lg leading-relaxed font-medium transition-all duration-300 transform opacity-100"
                  >
                    {para}
                  </p>
              ))}

              {!showMore && bottomSection.paragraphs?.length > 2 && (
                 <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none" />
              )}
            </div>

            {bottomSection.paragraphs?.length > 2 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="mt-8 group flex items-center justify-center gap-2 px-6 py-3 bg-white text-indigo-700 font-semibold rounded-xl border-2 border-indigo-100 hover:border-indigo-200 shadow-sm transition-all"
              >
                {showMore ? (
                  <>Show Less <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" /></>
                ) : (
                  <>Read Full Story <ChevronDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" /></>
                )}
              </button>
            )}
          </div>

        </div>
      </div>

    </section>
  );
}

export default HealingSeminarSection;