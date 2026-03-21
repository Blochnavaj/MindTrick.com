import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ActivitySquare } from "lucide-react";

function ModeWork() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch slides from backend  
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/how-it-works`)
      .then((res) => res.json())
      .then((data) => {
        setSlides(data);
      })
      .catch((err) => console.error("Failed to fetch mode work slides", err))
      .finally(() => setLoading(false));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-24 px-6 relative overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
            <div className="flex-1 space-y-6">
               <div className="h-12 bg-slate-200 animate-pulse rounded-full w-2/3 mb-10" />
               <div className="h-6 bg-slate-200 animate-pulse rounded-full w-full" />
               <div className="h-6 bg-slate-200 animate-pulse rounded-full w-5/6" />
               <div className="h-6 bg-slate-200 animate-pulse rounded-full w-4/6" />
            </div>
            <div className="flex-1 w-full h-[450px] bg-slate-200 animate-pulse rounded-[3rem]" />
         </div>
      </section>
    );
  }

  if (slides.length === 0) return null;

  return (
    <section className="bg-slate-50 relative overflow-hidden py-24 px-6 md:px-16 border-t border-slate-100">
      
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-[20%] w-[400px] h-[400px] bg-blue-50/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Text Block */}
          <div className="flex flex-col items-start z-10">
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs tracking-widest uppercase mb-8 shadow-sm">
              <ActivitySquare className="w-3.5 h-3.5" />
              How It Works
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-10 tracking-tight leading-[1.1]">
              Why Online Counseling?
            </h2>

            <div className="relative min-h-[220px] w-full mb-8">
               {/* Slide Title */}
               <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-6 leading-tight flex items-center gap-4 transition-all duration-500 transform translate-y-0 opacity-100">
                 <span className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 text-lg font-black shrink-0 shadow-inner">
                   {current + 1}
                 </span>
                 {slides[current].title}
               </h3>

               {/* Slide Description */}
               <p className="text-slate-600 text-lg leading-relaxed font-medium transition-all duration-500 delay-75 transform translate-y-0 opacity-100">
                 {slides[current].description}
               </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6 mt-4 p-4 bg-white rounded-3xl shadow-lg border border-slate-100 backdrop-blur-md">
              <button
                onClick={prevSlide}
                className="group w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-50 border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm active:scale-95"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-6 h-6 text-slate-500 group-hover:text-indigo-600 group-hover:-translate-x-0.5 transition-transform" />
              </button>

              <div className="flex items-center gap-3">
                 <span className="text-lg font-bold text-slate-800 font-mono tracking-wider tabular-nums">
                   {String(current + 1).padStart(2, "0")}
                 </span>
                 <span className="text-slate-300 font-light mx-1">/</span>
                 <span className="text-sm font-medium text-slate-400 font-mono tracking-wider tabular-nums">
                   {String(slides.length).padStart(2, "0")}
                 </span>
              </div>

              <button
                onClick={nextSlide}
                className="group w-14 h-14 rounded-2xl flex items-center justify-center bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all active:scale-95 border-none"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
            
            {/* Simple dot indicators beneath */}
            <div className="flex gap-2 mt-8 px-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current 
                    ? "w-8 bg-indigo-600" 
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Image Block */}
          <div className="relative z-10 w-full group">
            <div className="relative p-2 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
               {/* Soft animated gradient border effect */}
               <div className="absolute -inset-10 bg-gradient-to-tr from-indigo-500/10 via-blue-500/5 to-purple-500/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-spin-slow pointer-events-none" style={{ animationDuration: '15s' }} />
               
               {/* The actual image container */}
               <div className="overflow-hidden rounded-[2.5rem] bg-slate-100 relative z-10 w-full aspect-[4/3] lg:aspect-[4/5] max-h-[550px]">
                 <img
                    key={current} // Forces re-render on change to trigger simple CSS animation
                    src={slides[current].image}
                    alt={slides[current].title}
                    className="w-full h-full object-cover animate-fade-in-scale"
                    style={{ animation: 'fadeInScale 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
                 />
                 {/* Dark overlay for contrast */}
                 <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none" />
               </div>
            </div>
          </div>

        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeInScale {
            0% { opacity: 0; transform: scale(1.05); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}} />

      </div>
    </section>
  );
}

export default ModeWork;
