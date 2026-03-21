import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Youtube, Linkedin, Instagram, ArrowRight, HeartPulse, HeartHandshake } from "lucide-react";
import axios from "axios";

function Footer() {
  const [settings, setSettings] = useState(null);
  const [logo, setLogo] = useState("");

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/settings`
        );
        setSettings(res.data?.data);
      } catch (error) {
        console.error("Failed to fetch settings:", error);
      }
    };

    const fetchLogo = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/site/logo`
        );
        const data = await res.json();
        if (data?.logo) setLogo(data.logo);
      } catch (error) {
        console.error("Error fetching logo:", error);
      }
    };

    fetchSettings();
    fetchLogo();
  }, []);

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-slate-800 pb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start pr-0 lg:pr-12">
            <Link to="/" className="flex items-center gap-3 mb-6">
              {logo ? (
                <img src={logo} alt="Mind Trick Logo" className="h-10 brightness-0 invert opacity-90" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                    <HeartPulse className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    MindTRick<span className="text-pink-500">.</span>
                  </h2>
                </div>
              )}
            </Link>

            <p className="text-slate-400 text-[15px] leading-relaxed mb-8 max-w-sm">
              Your trusted partner in mental health and well-being. We provide professional psychological services, telecounseling, and individualized support for your journey towards healing.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {settings?.socialLinks?.facebook && (
                <a href={settings.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors duration-300 shadow-sm" title="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {settings?.socialLinks?.instagram && (
                <a href={settings.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:bg-pink-600 hover:text-white transition-colors duration-300 shadow-sm" title="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {settings?.socialLinks?.linkedin && (
                <a href={settings.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-sm" title="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {settings?.socialLinks?.youtube && (
                <a href={settings.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:bg-red-600 hover:text-white transition-colors duration-300 shadow-sm" title="YouTube">
                  <Youtube className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-lg mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-4 text-[15px]">
              <li><Link to="/" className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300">Home</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300">Our Services</Link></li>
              <li><Link to="/psychologist" className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300">Find a Psychologist</Link></li>
              <li><Link to="/about-us" className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-indigo-400 hover:translate-x-1 inline-block transition-all duration-300">Contact & Support</Link></li>
            </ul>
          </div>

          {/* Contact / CTA */}
          <div className="lg:col-span-4">
             <h3 className="text-white font-semibold text-lg mb-6 tracking-wide">Ready to start?</h3>
             <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-800/50 border border-slate-700/50 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-indigo-500/20 rounded-full blur-xl" />
                
                <h4 className="text-white font-medium mb-2 relative z-10 flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 text-indigo-400" /> Need Help Today?
                </h4>
                <p className="text-sm text-slate-400 mb-6 relative z-10">
                  Take the first step towards a healthier, happier mind. Our team is here for you.
                </p>

                <a
                  href={settings?.phonePrimary ? `tel:${settings.phonePrimary}` : "/contact"}
                  className="group w-full inline-flex items-center justify-between px-5 py-3.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium transition-colors relative z-10 shadow-lg shadow-indigo-500/20"
                >
                  <span>
                    {settings?.consultationCTA ? settings.consultationCTA : `Call Now: ${settings?.phonePrimary || ""}`}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </a>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} MindTRick Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Use</Link>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="text-slate-500">
              Designed by <span className="text-indigo-400 font-medium">Navaz Bloch</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;