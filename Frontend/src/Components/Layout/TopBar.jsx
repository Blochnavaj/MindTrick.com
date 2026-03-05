 import { Instagram, Linkedin, PhoneCall } from "lucide-react";
import React, { useEffect, useState } from "react";
import axios from "axios";

function TopBar() {
  const [settings, setSettings] = useState(null);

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

  return (
    <div className="bg-red-500 w-full text-white px-4 py-2">

      {/* Flex container responsive */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">

        {/* Topbar Text */}
        <p className="text-xs sm:text-sm md:text-base font-medium text-center md:text-left break-words leading-relaxed">
          {settings?.topbarText || "Loading..."}
        </p>

        {/* Right Side Contact + Social */}
        <div className="flex items-center gap-4">

          {/* Phone */}
          {settings?.phonePrimary && (
            <p className="flex items-center gap-1 font-semibold text-xs sm:text-sm">
              <PhoneCall size={16} />
              {settings.phonePrimary}
            </p>
          )}

          {/* LinkedIn */}
          {settings?.socialLinks?.linkedin && (
            <a
              href={settings.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-200 transition"
            >
              <Linkedin size={18} />
            </a>
          )}

          {/* Instagram */}
          {settings?.socialLinks?.instagram && (
            <a
              href={settings.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-200 transition"
            >
              <Instagram size={18} />
            </a>
          )}
        </div>

      </div>
    </div>
  );
}

export default TopBar;