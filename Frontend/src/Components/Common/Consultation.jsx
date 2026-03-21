import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Phone, Clock, Calendar, MessageSquare, ShieldCheck, CheckCircle2, X } from "lucide-react";

function Consultation() {
  const [settings, setSettings] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/settings`
        );
        setSettings(res.data.data);
      } catch (error) {
        console.error("Failed to fetch settings:", error);
      }
    };

    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!settings?.web3FormsAccessKey) {
      alert("Web3Forms API key not configured");
      return;
    }

    setLoading(true);
    const formData = new FormData(e.target);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setShowPopup(true);
        e.target.reset();
      }
    } catch (error) {
      console.error("Submission error:", error);
    }

    setLoading(false);
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-[#f8fbff] relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-[600px] h-[600px] bg-blue-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-blue-600 font-semibold text-xs tracking-widest uppercase mb-6 shadow-sm border border-blue-50">
            <Calendar className="w-4 h-4" /> Schedule A Session
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
            Book Your Consultation
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Take the first step towards a healthier mind. Select your preferred meeting date and let our specialists guide you.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* ================= LEFT SIDE: FORM ================= */}
          <div className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 md:p-12 h-fit">
            <h3 className="text-2xl font-bold mb-8 text-slate-900 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-500" /> Patient Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="access_key" value={settings?.web3FormsAccessKey || ""} />

              {/* Name + Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Phone + Case Selection */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                     <MessageSquare className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    name="case_type"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium appearance-none"
                  >
                    <option value="" disabled selected hidden>Select Consultation Type</option>
                    <option>Stress / Anxiety</option>
                    <option>Relationship Problems</option>
                    <option>Addiction Recovery</option>
                    <option>Depression</option>
                    <option>Personal Development</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>
              </div>

              {/* Date + Time */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="date"
                    name="meeting_date"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="time"
                    name="meeting_time"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
              </div>

              {/* Message */}
              <textarea
                name="message"
                rows="4"
                placeholder="Briefly describe what you'd like to discuss... (Optional)"
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium resize-none"
              />

              {/* Privacy Banner */}
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                   <h4 className="font-semibold text-emerald-800 text-sm">100% Confidential</h4>
                   <p className="text-emerald-700/80 text-sm mt-0.5">Your consultation details and personal information are strictly encrypted and secure.</p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !settings}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold shadow-lg transition-all ${
                  loading 
                  ? "bg-slate-300 text-slate-500 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 hover:-translate-y-0.5"
                }`}
              >
                {loading ? (
                   <>
                     <div className="w-5 h-5 border-2 border-slate-500/30 border-t-slate-500 rounded-full animate-spin" />
                     Scheduling...
                   </>
                ) : (
                   settings?.consultationCTA || "Confirm & Schedule Consultation"
                )}
              </button>
            </form>
          </div>

          {/* ================= RIGHT SIDE: Info Panels ================= */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Immediate Help Card */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2.5rem] p-8 text-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl" />
               <h3 className="text-xl font-bold mb-6 relative z-10 flex items-center gap-2">
                 Need Immediate Help?
               </h3>
               
               <div className="space-y-5 relative z-10">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm shrink-0">
                     <Phone className="w-4 h-4 text-blue-300" />
                   </div>
                   <span className="font-medium text-blue-50">{settings?.phonePrimary || "Loading..."}</span>
                 </div>
                 
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm shrink-0">
                     <Mail className="w-4 h-4 text-blue-300" />
                   </div>
                   <span className="font-medium text-blue-50">{settings?.email || "Loading..."}</span>
                 </div>

                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm shrink-0">
                     <Clock className="w-4 h-4 text-blue-300" />
                   </div>
                   <span className="font-medium text-blue-50">{settings?.availability || "Working Hours"}</span>
                 </div>
               </div>

               <a
                 href={`tel:${settings?.phonePrimary}`}
                 className="mt-8 flex items-center justify-center w-full bg-white text-indigo-900 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition-colors relative z-10"
               >
                 Call Now
               </a>
            </div>

            {/* Why Choose Us Card */}
            <div className="bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8">
               <h3 className="text-xl font-bold text-slate-900 mb-6">
                 Why Choose Us?
               </h3>
               <div className="space-y-4">
                 {settings?.whyChooseUs?.map((item, index) => (
                   <div key={index} className="flex items-start gap-3">
                     <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                     <p className="text-slate-600 font-medium">{item}</p>
                   </div>
                 ))}
               </div>
            </div>

          </div>

        </div>
      </div>

      {/* ================= SUCCESS POPUP ================= */}
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          showPopup ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowPopup(false)} />
        <div className={`relative bg-white rounded-[2rem] shadow-2xl p-8 max-w-sm w-full text-center transform transition-all duration-300 ${
          showPopup ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}>
          <div className="absolute top-4 right-4">
            <button onClick={() => setShowPopup(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
               <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Sent!</h3>
          <p className="text-slate-600 mb-8 font-medium">
            Your consultation request has been successfully submitted. We will reach out to you shortly via WhatsApp to confirm the appointment.
          </p>
          
          <button
            onClick={() => setShowPopup(false)}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>

    </section>
  );
}

export default Consultation;