import { Instagram, Linkedin, PhoneCall, BellRing, Facebook, Youtube } from "lucide-react";
import React, { useEffect, useState } from "react";
import axios from "axios";

function TopBar() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/settings`
        );
        setSettings(res.data?.data);
      } catch (error) {
        console.error("Failed to fetch settings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  if (loading) {
    return (
      <div className="bg-indigo-950 w-full px-4 py-2.5 flex justify-center border-b border-indigo-900/50">
        <div className="w-64 h-4 bg-indigo-900 animate-pulse rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="bg-indigo-950 text-indigo-100 w-full px-4 py-2 relative z-50 border-b border-indigo-900">
      
      {/* Flex container responsive */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left Side: Announcement Text */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center shrink-0">
            <BellRing size={14} className="text-indigo-300" />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-pink-500 rounded-full animate-ping"></span>
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-center md:text-left tracking-wide">
            {settings?.topbarText || "Welcome to Mind Trick Clinic. Professional online counseling."}
          </p>
        </div>

        {/* Right Side: Contact + Social */}
        <div className="flex items-center gap-6">

          {/* Social Links */}
          <div className="flex items-center gap-3 border-r border-indigo-800/50 pr-6">
            {settings?.socialLinks?.linkedin && (
              <a
                href={settings.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-white hover:-translate-y-0.5 transition-all outline-none"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
            )}

            {settings?.socialLinks?.instagram && (
              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-white hover:-translate-y-0.5 transition-all outline-none"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
            )}

            {settings?.socialLinks?.facebook && (
              <a
                href={settings.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-white hover:-translate-y-0.5 transition-all outline-none"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
            )}

            {settings?.socialLinks?.youtube && (
              <a
                href={settings.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-white hover:-translate-y-0.5 transition-all outline-none"
                aria-label="YouTube"
              >
                <Youtube size={15} />
              </a>
            )}
          </div>

          {/* Phone Number */}
          {settings?.phonePrimary && (
            <a 
              href={`tel:${settings.phonePrimary}`}
              className="group flex items-center gap-1.5 font-semibold text-xs sm:text-sm hover:text-white transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-indigo-900 flex items-center justify-center group-hover:bg-indigo-800 transition-colors">
                <PhoneCall size={10} className="text-indigo-300 group-hover:text-white" />
              </div>
              <span className="tracking-wide">{settings.phonePrimary}</span>
            </a>
          )}

        </div>

      </div>
    </div>
  );
}

export default TopBar;