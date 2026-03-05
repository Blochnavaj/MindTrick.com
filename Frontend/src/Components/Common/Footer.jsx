 import React, { useEffect, useState } from "react";
import { Facebook, Youtube, Linkedin } from "lucide-react";
import axios from "axios";

function Footer() {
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
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                MT
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                Mind Trick Clinic
              </h2>
            </div>

            <p className="mt-4 text-gray-600 text-sm leading-relaxed max-w-sm">
              Your trusted partner in mental health and well-being. We provide
              professional psychological services including telecounseling,
              workshops, and individualized support for anxiety, depression,
              trauma, stress, OCD, and more.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Main Links</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="hover:text-indigo-600 cursor-pointer">Home</li>
              <li className="hover:text-indigo-600 cursor-pointer">Services</li>
              <li className="hover:text-indigo-600 cursor-pointer">Psychologist</li>
              <li className="hover:text-indigo-600 cursor-pointer">About</li>
              <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* CTA + Social */}
          <div className="flex flex-col gap-4">
            <h3 className="text-gray-900 font-semibold">Connect With Us</h3>

            <div className="flex gap-4">

              {/* Facebook */}
              {settings?.socialLinks?.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white shadow hover:bg-indigo-50"
                >
                  <Facebook className="w-5 h-5 text-indigo-600" />
                </a>
              )}

              {/* Youtube */}
              {settings?.socialLinks?.youtube && (
                <a
                  href={settings.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white shadow hover:bg-indigo-50"
                >
                  <Youtube className="w-5 h-5 text-red-600" />
                </a>
              )}

              {/* LinkedIn */}
              {settings?.socialLinks?.linkedin && (
                <a
                  href={settings.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white shadow hover:bg-indigo-50"
                >
                  <Linkedin className="w-5 h-5 text-blue-600" />
                </a>
              )}

            </div>

            {/* Dynamic CTA Button */}
            <a
              href={`tel:${settings?.phonePrimary}`}
              className="mt-4 w-fit px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition"
            >
              {settings?.consultationCTA
                ? settings.consultationCTA
                : `Call Now: ${settings?.phonePrimary || ""}`}
            </a>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm text-gray-500">
          © 2025 Mindful Insights. All rights reserved. | Privacy Policy | Terms of Use
          <span className="block mt-1 text-xs text-gray-400">
            Website designed by Navaz Bloch
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;