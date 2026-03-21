import React, { useEffect, useState } from "react";
import axios from "axios";
import { Activity } from "lucide-react";

function Testimonials() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/stats`);
        setStats(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-24 px-6 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto flex gap-8 justify-center">
           {[1, 2, 3, 4].map(i => (
             <div key={i} className="flex-1 h-40 bg-slate-800 rounded-3xl animate-pulse" />
           ))}
        </div>
      </section>
    );
  }

  if (stats.length === 0) return null;

  return (
    <section className="relative w-full py-24 px-6 bg-slate-900 border-y border-slate-800 overflow-hidden">
      
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtbGgtaHYtbGgtaHYtbGgtdjJoNHYyaDR2MmgydjJoMnZtb20tbW0tdi1sdi1oOXYyaDR2MmgydjJoMnYtbGItbGItbC02LjgtNi44bC0xLjQtMS40IiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz48L2c+PC9zdmc+')] opacity-30" />
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Subtle Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-indigo-400 font-semibold text-xs tracking-widest uppercase mb-4 shadow-sm backdrop-blur-sm">
            <Activity className="w-3.5 h-3.5" />
            Our Impact
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Trusted by Thousands
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, idx) => (
            <div 
              key={item._id} 
              className="group relative bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-[2.5rem] p-8 text-center hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/10 overflow-hidden"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />

              <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-900/50 border border-slate-700/50 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative z-10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-10 h-10 object-contain drop-shadow-md brightness-0 invert opacity-90"
                />
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 mb-4 tracking-tight relative z-10">
                {item.title}
              </h2>
              
              <p className="text-slate-400 font-medium leading-relaxed relative z-10 text-sm">
                {item.desc}
              </p>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
