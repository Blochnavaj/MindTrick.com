import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { 
  Settings, 
  Save, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  Globe, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube,
  Key,
  ShieldCheck,
  Plus,
  Trash2,
  X,
  ExternalLink,
  Info
} from "lucide-react";

function WebsiteSetting() {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  const [formData, setFormData] = useState({
    topbarText: "",
    phonePrimary: "",
    phoneSecondary: "",
    email: "",
    availability: "",
    consultationCTA: "",
    web3FormsAccessKey: "",
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    },
    whyChooseUs: [""],
  });

  // Fetch settings
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/settings`
        );

        if (res.data) {
          setFormData({
            ...res.data,
            socialLinks: res.data.socialLinks || {},
            whyChooseUs: res.data.whyChooseUs?.length > 0 ? res.data.whyChooseUs : [""],
          });
        }
      } catch (error) {
        toast.error("Failed to load settings data");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("social_")) {
      const key = name.split("_")[1];
      setFormData({
        ...formData,
        socialLinks: {
          ...formData.socialLinks,
          [key]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Why Choose Us change
  const handleWhyChange = (index, value) => {
    const updated = [...formData.whyChooseUs];
    updated[index] = value;
    setFormData({
      ...formData,
      whyChooseUs: updated,
    });
  };

  const addWhyField = () => {
    setFormData({
      ...formData,
      whyChooseUs: [...formData.whyChooseUs, ""],
    });
  };

  const removeWhyField = (index) => {
    if (formData.whyChooseUs.length > 1) {
      const updated = formData.whyChooseUs.filter((_, i) => i !== index);
      setFormData({
        ...formData,
        whyChooseUs: updated,
      });
    } else {
      toast.error("At least one point is required");
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/settings/update`,
        formData
      );
      toast.success("Website settings updated successfully! 🎉");
    } catch (error) {
      toast.error("Failed to update settings");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
           <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
           <p className="font-medium text-gray-500 animate-pulse">Loading Global Settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <Settings className="w-8 h-8 text-indigo-600 p-1.5 bg-indigo-100 rounded-lg" />
              Global Settings
            </h1>
            <p className="mt-2 text-gray-500">Manage contact information, APIs, and website-wide content</p>
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition ${
              loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700 hover:shadow"
            }`}
          >
            {loading ? (
              <>
                 <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save All Changes
              </>
            )}
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Main Left Column */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* General & Contact Information Card */}
            <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-100 pb-4 mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-indigo-500" />
                General & Contact Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-gray-400" /> Topbar Announcement Text
                  </label>
                  <input
                    type="text"
                    name="topbarText"
                    value={formData.topbarText}
                    onChange={handleChange}
                    placeholder="e.g. Free 15-minute consultation for new patients!"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                  <p className="text-xs text-gray-500 mt-2">This text appears at the very top of your website</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> Primary Phone
                    </label>
                    <input
                      type="text"
                      name="phonePrimary"
                      value={formData.phonePrimary}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gray-400" /> Secondary Phone
                    </label>
                    <input
                      type="text"
                      name="phoneSecondary"
                      value={formData.phoneSecondary}
                      onChange={handleChange}
                      placeholder="+1 (555) 987-6543"
                      className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-gray-400" /> Support Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="contact@mindtrick.clinic"
                      className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gray-400" /> Working Hours
                    </label>
                    <input
                      type="text"
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      placeholder="Mon - Fri: 9:00 AM - 6:00 PM"
                      className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Consultation Button Text (CTA)
                  </label>
                  <input
                    type="text"
                    name="consultationCTA"
                    value={formData.consultationCTA}
                    onChange={handleChange}
                    placeholder="e.g. Book Consultation"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-8">
               <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-indigo-500" />
                    Why Choose Us Section
                  </h3>
                   <button
                    onClick={addWhyField}
                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-indigo-50 transition"
                  >
                    <Plus className="w-4 h-4" /> Add Highlight
                  </button>
                </div>
              
              <div className="space-y-3">
                {formData.whyChooseUs.map((item, index) => (
                  <div key={index} className="flex gap-3 group items-center">
                    <div className="bg-gray-100 text-gray-400 px-3 py-2 rounded-lg text-sm font-bold select-none border border-transparent">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleWhyChange(index, e.target.value)}
                      placeholder="e.g. Expert Team of Professionals"
                      className="flex-1 border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeWhyField(index)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                      title="Remove"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
             {/* Web3Forms Integration */}
             <div className="bg-gradient-to-br from-indigo-50 to-blue-50 ring-1 ring-indigo-100 shadow-sm rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
                    <Key className="w-5 h-5 text-indigo-600" />
                    Forms Integration
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowGuide(true)}
                    className="p-1.5 text-indigo-600 hover:bg-indigo-100 rounded-lg transition"
                    title="How to get API Key"
                  >
                    <Info className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="text-sm text-indigo-800/80 mb-4 leading-relaxed">
                  Enter your Web3Forms access key below to enable the contact forms on your live website.
                </p>

                <div className="relative">
                  <input
                    type="password"
                    name="web3FormsAccessKey"
                    value={formData.web3FormsAccessKey || ""}
                    onChange={handleChange}
                    placeholder="Enter Access Key..."
                    className="w-full border-indigo-200 bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 pr-10 rounded-xl transition border outline-none font-mono text-sm shadow-sm"
                  />
                  <div className="absolute right-3 top-3 text-indigo-300">
                    <Key className="w-5 h-5" />
                  </div>
                </div>
            </div>

            {/* Social Links Form */}
            <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-100 pb-4 mb-6">
                Social Media Links
              </h3>

              <div className="space-y-4">
                {[
                  { name: "facebook", icon: Facebook, color: "text-[#1877F2]" },
                  { name: "instagram", icon: Instagram, color: "text-[#E4405F]" },
                  { name: "linkedin", icon: Linkedin, color: "text-[#0A66C2]" },
                  { name: "youtube", icon: Youtube, color: "text-[#FF0000]" },
                ].map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <div key={platform.name}>
                      <div className="relative flex items-center">
                        <div className={`absolute left-3 p-1 bg-gray-50 rounded-md ${platform.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          name={`social_${platform.name}`}
                          value={formData.socialLinks?.[platform.name] || ""}
                          onChange={handleChange}
                          placeholder={`https://${platform.name}.com/yourpage`}
                          className="w-full pl-11 border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-2.5 rounded-xl transition border outline-none text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Web3Forms Guide Popup Modal */}
      {showGuide && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl transform transition-all border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl">
                  <Key className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Get API Key</h3>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-4 text-gray-600">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">1</span>
                <span>Visit <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline inline-flex items-center gap-1 font-medium">web3forms.com <ExternalLink className="w-3 h-3" /></a></span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">2</span>
                <span>Click the <strong>Get Access Key</strong> button</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">3</span>
                <span>Enter your email address</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">4</span>
                <span>Check your inbox for an email from Web3Forms</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">5</span>
                <span>Copy the given <strong>Access Key</strong></span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">6</span>
                <span>Paste it exactly in the integration field</span>
              </li>
            </ol>

            <button
              onClick={() => setShowGuide(false)}
              className="mt-8 w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition shadow-sm"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default WebsiteSetting;