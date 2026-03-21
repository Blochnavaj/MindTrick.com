import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

function ServicesHero({
  title = "Our Specialized Services",
  description = "Professional psychological counseling tailored to help you overcome stress, anxiety, and emotional challenges in a safe, confidential, and compassionate environment.",
  primaryButtonText = "Book Consultation",
  secondaryButtonText = "Contact Support",
  onPrimaryClick,
  onSecondaryClick,
}) {
  const navigate = useNavigate();

  const handlePrimary = () => {
    if (onPrimaryClick) return onPrimaryClick();
    navigate("/contact"); 
  };

  const handleSecondary = () => {
    if (onSecondaryClick) return onSecondaryClick();
    navigate("/contact");
  };

  return (
    <section className="relative w-full bg-[#f8fbff] overflow-hidden py-24 md:py-32">
      
      {/* Soft Light Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-100/50 to-transparent rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Dot Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-60" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* Soft Modern Pill Badge */}
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-blue-600 font-semibold text-xs tracking-widest uppercase mb-8 shadow-sm border border-blue-50">
          <Sparkles className="w-3.5 h-3.5" />
          Mind Trick Clinic
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6 tracking-tight">
          {title.split(' ').map((word, i) => (
            i === title.split(' ').length - 1 
              ? <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> {word}</span> 
              : <span key={i}> {word}</span>
          ))}
        </h1>

        {/* Description */}
        <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-medium">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          
          <button
            onClick={handlePrimary}
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
          >
            {primaryButtonText}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={handleSecondary}
            className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 hover:border-slate-300 hover:text-blue-600 transition-all shadow-sm active:scale-[0.98]"
          >
            <MessageCircle className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
            {secondaryButtonText}
          </button>

        </div>
      </div>
    </section>
  );
}

export default ServicesHero;