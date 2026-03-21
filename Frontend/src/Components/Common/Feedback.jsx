import React, { useEffect, useState } from "react";
import axios from "axios";
import { Quote, MessageSquareHeart, ChevronDown, ChevronUp } from "lucide-react";

function Feedback() {
  const [testimonials, setTestimonials] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`);
        setTestimonials(res.data);
      } catch (error) {
        console.error("Failed to load feedback");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  const visibleTestimonials = expanded
    ? testimonials
    : testimonials.slice(0, 4);

  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-1/3 h-[500px] bg-gradient-to-l from-indigo-50/50 to-transparent blur-3xl rounded-full opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-[500px] bg-gradient-to-r from-blue-50/50 to-transparent blur-3xl rounded-full opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-4">
            <MessageSquareHeart className="w-3.5 h-3.5" />
            Patient Feedback
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Stories of Healing & Hope
          </h2>
          <p className="mt-4 text-lg text-slate-600 font-medium">
            Read authentic experiences from those who have walked the path to better mental wellness with us.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-3xl p-8 animate-pulse shadow-sm h-64">
                <div className="w-10 h-10 bg-slate-200 rounded-full mb-6" />
                <div className="space-y-3">
                  <div className="h-3 bg-slate-200 rounded-full w-full" />
                  <div className="h-3 bg-slate-200 rounded-full w-5/6" />
                  <div className="h-3 bg-slate-200 rounded-full w-4/6" />
                </div>
                <div className="h-4 bg-slate-200 rounded-full w-1/3 mt-8" />
              </div>
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-12 text-center text-slate-500 max-w-2xl mx-auto shadow-sm">
            <Quote className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="font-medium">No patient feedback available at this time.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-start">
              {visibleTestimonials.map((item, idx) => (
                <div
                  key={item._id}
                  className="group rounded-3xl p-8 bg-white border border-slate-100 shadow-[0_2px_15px_-3px_rgba(6,81,237,0.05)] hover:shadow-[0_20px_40px_-5px_rgba(6,81,237,0.1)] transition-all duration-300 hover:-translate-y-1 relative"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Quote className="w-10 h-10 text-indigo-100 mb-6 group-hover:text-indigo-200 transition-colors" />
                  <p className="text-slate-600 italic leading-relaxed mb-8 text-[15px]">
                    "{item.text}"
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-100 to-blue-50 flex items-center justify-center text-indigo-700 font-bold text-lg border border-indigo-200/50">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-0.5">Verified Patient</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {testimonials.length > 4 && (
              <div className="mt-14 flex justify-center">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-slate-50 text-slate-700 font-semibold hover:bg-indigo-50 hover:text-indigo-700 transition border border-slate-200 hover:border-indigo-200 shadow-sm"
                >
                  {expanded ? (
                    <>Show Less <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" /></>
                  ) : (
                    <>Read More Stories <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" /></>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Feedback;