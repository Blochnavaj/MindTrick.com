import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Languages,
  Stethoscope,
  CalendarCheck,
  Banknote,
  GraduationCap,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE_URL;

function Psychologist() {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${API}/api/doctor`);
        setDoctor(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load doctor profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [API]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-32 px-6 flex justify-center">
        <div className="w-full max-w-7xl h-[800px] bg-slate-200 animate-pulse rounded-[3rem]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 text-center">
         <div className="w-20 h-20 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
           <span className="text-3xl font-black">!</span>
         </div>
         <h2 className="text-2xl font-bold text-slate-800 mb-2">Oops! Something went wrong</h2>
         <p className="text-slate-500">{error}</p>
      </div>
    );
  }

  if (!doctor) return null;

  return (
    <div className="min-h-screen bg-[#f8fbff] pt-28 pb-20 px-6 font-sans relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-[600px] h-[600px] bg-blue-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* ================= LEFT SIDE: Sticky Profile Card ================= */}
          <div className="lg:col-span-4 relative">
             <div className="bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden sticky top-28">
                
                {/* Image Container */}
                <div className="relative aspect-[4/5] w-full group overflow-hidden bg-slate-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent z-10" />
                  <img
                    src={doctor.image || "https://via.placeholder.com/600x800?text=Doctor+Profile"}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                     <h1 className="text-3xl lg:text-4xl font-extrabold text-white mb-2 tracking-tight">
                       {doctor.name}
                     </h1>
                     <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-sm">
                       <Award className="w-4 h-4 text-cyan-300" />
                       {doctor.designation}
                     </p>
                  </div>
                </div>

                {/* Quick Info Grid inside sticky card */}
                <div className="p-8 grid grid-cols-2 gap-x-4 gap-y-6">
                  
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Stethoscope className="w-4 h-4 text-blue-500" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Experience</span>
                    </div>
                    <p className="font-bold text-slate-800 text-[15px]">{doctor.experience}</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Banknote className="w-4 h-4 text-green-500" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Cons. Fee</span>
                    </div>
                    <p className="font-bold text-slate-800 text-[15px]">{doctor.fee}</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Languages className="w-4 h-4 text-indigo-500" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Languages</span>
                    </div>
                    <p className="font-bold text-slate-800 text-[15px]">{doctor.languages}</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-400">
                      <CalendarCheck className="w-4 h-4 text-purple-500" />
                      <span className="text-xs uppercase tracking-wider font-semibold">Availability</span>
                    </div>
                    <p className="font-bold text-slate-800 text-[15px]">{doctor.availability}</p>
                  </div>

                </div>

                <div className="px-8 pb-8">
                  <button
                    onClick={() => navigate("/contact")}
                    className="group w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-0.5 transition-all outline-none"
                  >
                    Book Appointment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

             </div>
          </div>

          {/* ================= RIGHT SIDE: Detailed Content ================= */}
          <div className="lg:col-span-8 flex flex-col gap-8">
             
             {/* About Section */}
             <div className="bg-white rounded-[2.5rem] p-10 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
                     <Sparkles className="w-6 h-6" />
                   </div>
                   <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">About {doctor.name.split(" ")[0]}</h2>
                </div>
                
                <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                   {doctor.about1 && <p>{doctor.about1}</p>}
                   {doctor.about2 && <p>{doctor.about2}</p>}
                </div>
             </div>

             {/* Specializations & Contact Grid Layout */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Specializations */}
                <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 h-full">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-500" /> Areas of Expertise
                  </h3>
                  
                  <div className="flex flex-wrap gap-2.5">
                    {doctor.specializations?.map((spec, index) => (
                      <span key={index} className="px-4 py-2 bg-indigo-50 text-indigo-700 font-semibold text-sm rounded-xl border border-indigo-100/50">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 h-full">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-pink-500" /> Contact Details
                  </h3>
                  
                  <div className="space-y-6">
                    <a href={`tel:${doctor.phone}`} className="group flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-[15px]">{doctor.phone}</span>
                    </a>
                    <a href={`mailto:${doctor.email}`} className="group flex items-center gap-4 text-slate-600 hover:text-blue-600 transition-colors">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-[15px] max-w-[200px] truncate">{doctor.email}</span>
                    </a>
                    <div className="flex items-start gap-4 text-slate-600">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-[15px] mt-2.5">{doctor.location}</span>
                    </div>
                  </div>
                </div>

             </div>

             {/* Notice Banner */}
             <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] p-8 md:p-10 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 shadow-inner border border-white/20">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Important Notice</h3>
                    <p className="text-blue-100 font-medium text-[15px]">
                      All consultations are strictly appointment-based only. Please book your appointment in advance to secure your session.
                    </p>
                  </div>
                </div>
             </div>

             {/* Education & Certs */}
             {doctor.education && doctor.education.length > 0 && (
               <div className="mt-8">
                 <div className="flex items-center gap-3 mb-8 px-2">
                   <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shadow-inner">
                     <GraduationCap className="w-6 h-6" />
                   </div>
                   <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Education & Certificates</h2>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                   {doctor.education.map((edu, index) => (
                     <div key={index} className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300">
                       <Award className="w-8 h-8 text-purple-500 mb-5" />
                       <h4 className="font-bold text-slate-900 text-lg mb-2 leading-tight">{edu.title}</h4>
                       <p className="text-slate-500 font-medium text-sm">{edu.institute}</p>
                     </div>
                   ))}
                 </div>
               </div>
             )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default Psychologist;