import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

function Hero() {
  return (
    <section className="relative w-full bg-slate-50 overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-100/50 to-transparent pointer-events-none" />
      <div className="absolute -top-[200px] -right-[200px] w-[600px] h-[600px] rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute top-[100px] -left-[150px] w-[500px] h-[500px] rounded-full bg-purple-100/40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left z-10 flex flex-col items-center lg:items-start">
          
          {/* Subtle Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 text-indigo-700 font-medium text-sm mb-6 shadow-sm shadow-indigo-100/50 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-indigo-500" /> 
            <span>Transform Your Life Today</span>
          </div>

          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-slate-900 tracking-tight">
            Your Mental Wellness, <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              From the Comfort of Home
            </span>
          </h1>

          <p className="mt-6 text-slate-600 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Professional online counseling tailored to your needs. Accessible, confidential, and compassionate care for your mental health journey.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link 
              to="/psychologist" 
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all outline-none focus:ring-4 focus:ring-indigo-100 flex items-center justify-center gap-2 group"
            >
              Book Consultation 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/services" 
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all outline-none focus:ring-4 focus:ring-slate-100 flex items-center justify-center"
            >
              Explore Services
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 pt-8 border-t border-slate-200/60 flex flex-col sm:flex-row items-center gap-6 text-sm font-medium text-slate-600 w-full justify-center lg:justify-start">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Certified Therapists</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>100% Confidential</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span>Flexible Scheduling</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center relative z-10 w-full max-w-lg lg:max-w-none">
          <div className="relative w-full aspect-square max-w-[500px] xl:max-w-[600px] mx-auto">
            {/* Soft backdrop shape behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100 to-white rounded-full scale-[0.85] opacity-50 blur-xl"></div>
            
            <img
              src={assets.hero}
              alt="Mental wellness illustration"
              className="relative w-full h-full object-contain filter drop-shadow-2xl animate-float"
              style={{ animation: 'float 6s ease-in-out infinite' }}
            />
            
            {/* Small floating info card */}
            <div className="absolute -bottom-6 -left-6 sm:bottom-10 sm:-left-12 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-white flex items-center gap-4 animate-bounce-slow" style={{ animation: 'bounce-slow 8s ease-in-out infinite' }}>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <span className="text-2xl">🌱</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 leading-tight">Begin Healing</p>
                <p className="text-xs font-medium text-slate-500">Take the first step</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Basic keyframes for standard tailwind without modifying tailwind.config.js */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes bounce-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}} />
    </section>
  );
}

export default Hero;