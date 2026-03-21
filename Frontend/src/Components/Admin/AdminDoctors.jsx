import React, { useState, useEffect } from "react";
import { Upload, Plus, Trash2, Save, User, Building, Book, MessageSquare, Briefcase, Languages, Clock, Phone, MapPin, Mail, ImageIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_BASE_URL;

function AdminDoctors() {
  const [doctor, setDoctor] = useState({
    name: "",
    designation: "",
    experience: "",
    fee: "",
    languages: "",
    availability: "",
    about1: "",
    about2: "",
    phone: "",
    email: "",
    location: "",
    image: "",
    specializations: [],
    education: [],
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Fetch doctor on load
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${API}/api/doctor`);
        if (res.data) setDoctor(res.data);
      } catch (error) {
        toast.error("Failed to load doctor data");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchDoctor();
  }, []);

  // Handle input change
  const handleChange = (field, value) => {
    setDoctor({ ...doctor, [field]: value });
  };

  // Handle image upload
  const handleImageUpload = (file) => {
    if (file) {
      setImageFile(file);
      setDoctor({
        ...doctor,
        image: URL.createObjectURL(file), // Generate local preview URL
      });
    }
  };

  // Specializations
  const addSpecialization = () => {
    setDoctor({
      ...doctor,
      specializations: [...(doctor.specializations || []), ""],
    });
  };

  const updateSpecialization = (index, value) => {
    const updated = [...doctor.specializations];
    updated[index] = value;
    setDoctor({ ...doctor, specializations: updated });
  };

  const deleteSpecialization = (index) => {
    const updated = doctor.specializations.filter((_, i) => i !== index);
    setDoctor({ ...doctor, specializations: updated });
  };

  // Education
  const addEducation = () => {
    setDoctor({
      ...doctor,
      education: [...(doctor.education || []), { title: "", institute: "" }],
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...doctor.education];
    updated[index][field] = value;
    setDoctor({ ...doctor, education: updated });
  };

  const deleteEducation = (index) => {
    const updated = doctor.education.filter((_, i) => i !== index);
    setDoctor({ ...doctor, education: updated });
  };

  // Save Doctor API
  const handleSave = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      // text fields
      formData.append("name", doctor.name || "");
      formData.append("designation", doctor.designation || "");
      formData.append("experience", doctor.experience || "");
      formData.append("fee", doctor.fee || "");
      formData.append("languages", doctor.languages || "");
      formData.append("availability", doctor.availability || "");
      formData.append("about1", doctor.about1 || "");
      formData.append("about2", doctor.about2 || "");
      formData.append("phone", doctor.phone || "");
      formData.append("email", doctor.email || "");
      formData.append("location", doctor.location || "");

      // arrays
      formData.append(
        "specializations",
        JSON.stringify(doctor.specializations || [])
      );

      formData.append(
        "education",
        JSON.stringify(doctor.education || [])
      );

      // image
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await axios.put(`${API}/api/doctor`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Doctor profile updated successfully 🚀");

    } catch (error) {
      console.log(error);

      const backendError = error.response?.data?.message;

      toast.error(
        backendError
          ? `Backend Error: ${backendError}`
          : "Failed to update doctor profile"
      );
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
          <p className="font-semibold text-gray-500 animate-pulse">Loading Profile Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              <User className="w-8 h-8 text-indigo-600 p-1.5 bg-indigo-100 rounded-lg" />
              Doctor Profile Settings
            </h1>
            <p className="mt-2 text-gray-500">Update personal information, specializations, and availability</p>
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-sm transition ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700 hover:shadow"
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
                Save Changes
              </>
            )}
          </button>
        </div>

        <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-10">

          <div className="grid md:grid-cols-12 gap-10">
            {/* Left Column: Image Upload */}
            <div className="md:col-span-4 flex flex-col items-center">
              <label className="w-full relative group cursor-pointer block border-2 border-dashed border-gray-200 rounded-3xl overflow-hidden hover:border-indigo-400 transition-colors aspect-square bg-gray-50 flex flex-col justify-center items-center">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt="Doctor"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 p-6 text-center">
                    <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center">
                      <Upload className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">Upload Photo</p>
                    <p className="text-xs text-gray-400">JPG, PNG, GIF</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-white font-medium bg-white/20 px-4 py-2 rounded-full">
                    <ImageIcon className="w-5 h-5" /> Change Image
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files[0])}
                  className="hidden"
                />
              </label>
              <p className="text-center text-xs text-gray-500 mt-4 px-2">
                Recommended size: 600x600px. High quality images yield best results on the live site.
              </p>
            </div>

            {/* Right Column: Key Details */}
            <div className="md:col-span-8 space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-3">Basic Details</h3>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-gray-400" /> Full Name
                  </label>
                  <input
                    type="text"
                    value={doctor.name || ""}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="e.g. Dr. John Doe"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-gray-400" /> Designation
                  </label>
                  <input
                    type="text"
                    value={doctor.designation || ""}
                    onChange={(e) => handleChange("designation", e.target.value)}
                    placeholder="e.g. Chief Psychologist"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <Book className="w-4 h-4 text-gray-400" /> Experience
                  </label>
                  <input
                    type="text"
                    value={doctor.experience || ""}
                    onChange={(e) => handleChange("experience", e.target.value)}
                    placeholder="e.g. 15 Years"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gray-400" /> Availability
                  </label>
                  <input
                    type="text"
                    value={doctor.availability || ""}
                    onChange={(e) => handleChange("availability", e.target.value)}
                    placeholder="e.g. Mon-Fri, 9am - 5pm"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Extended Details Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Column 1: Contact info & Languages */}
          <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-8 space-y-6">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-3">Contact & Additional Info</h3>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-gray-400" /> Phone Number
                </label>
                <input
                  type="text"
                  value={doctor.phone || ""}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+1 234 567 890"
                  className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-gray-400" /> Email Address
                </label>
                <input
                  type="email"
                  value={doctor.email || ""}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="doctor@example.com"
                  className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gray-400" /> Location / Clinic
                </label>
                <input
                  type="text"
                  value={doctor.location || ""}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="New York, NY"
                  className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-gray-400" /> Languages
                  </label>
                  <input
                    type="text"
                    value={doctor.languages || ""}
                    onChange={(e) => handleChange("languages", e.target.value)}
                    placeholder="English, Spanish"
                    className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-semibold">
                    Consultation Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-gray-400 font-medium">$</span>
                    <input
                      type="text"
                      value={doctor.fee || ""}
                      onChange={(e) => handleChange("fee", e.target.value)}
                      placeholder="150"
                      className="w-full pl-8 border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Lists */}
          <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-8 space-y-8 flex flex-col">

            {/* Specializations */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-4 border-b pb-3">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Building className="w-5 h-5 text-indigo-500" />
                  Specializations
                </h3>
                <button
                  onClick={addSpecialization}
                  className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-indigo-50 transition"
                >
                  <Plus className="w-4 h-4" /> Add Line
                </button>
              </div>

              <div className="space-y-3">
                {(doctor.specializations || []).length === 0 && (
                  <p className="text-sm text-gray-500 italic py-2 text-center border-2 border-dashed rounded-lg bg-gray-50 border-gray-200">No specializations added</p>
                )}
                {(doctor.specializations || []).map((item, index) => (
                  <div key={index} className="flex gap-2 items-center group">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateSpecialization(index, e.target.value)}
                      placeholder={`Specialization ${index + 1}`}
                      className="flex-1 border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-2.5 rounded-lg transition border outline-none"
                    />
                    <button
                      onClick={() => deleteSpecialization(index)}
                      className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-4 border-b pb-3">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Book className="w-5 h-5 text-indigo-500" />
                  Education History
                </h3>
                <button
                  onClick={addEducation}
                  className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-indigo-50 transition"
                >
                  <Plus className="w-4 h-4" /> Add Degree
                </button>
              </div>

              <div className="space-y-4">
                {(doctor.education || []).length === 0 && (
                  <p className="text-sm text-gray-500 italic py-2 text-center border-2 border-dashed rounded-lg bg-gray-50 border-gray-200">No education added</p>
                )}
                {(doctor.education || []).map((edu, index) => (
                  <div key={index} className="flex bg-gray-50 border border-gray-100 p-3 rounded-xl gap-3 group relative items-start">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={edu.title}
                        onChange={(e) => updateEducation(index, "title", e.target.value)}
                        placeholder="Degree Title (e.g. Ph.D. in Psychology)"
                        className="w-full border-gray-200 bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-2 text-sm rounded-lg transition border outline-none"
                      />
                      <input
                        type="text"
                        value={edu.institute}
                        onChange={(e) => updateEducation(index, "institute", e.target.value)}
                        placeholder="University / Institute"
                        className="w-full border-gray-200 bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-2 text-sm rounded-lg transition border outline-none"
                      />
                    </div>
                    <button
                      onClick={() => deleteEducation(index)}
                      className="text-gray-400 hover:text-red-600 p-1.5 bg-white shadow-sm rounded-md border border-gray-200 transition mt-1"
                      title="Delete Education"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* About Section (Full width) */}
        <div className="bg-white ring-1 ring-gray-900/5 shadow-sm rounded-2xl p-6 md:p-10 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-3 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-500" />
            Biography / About Section
          </h3>
          <p className="text-sm text-gray-500 mb-4">Provide a detailed description of the doctor's approach, career, and patient philosophy.</p>

          <div className="space-y-4">
            <label className="block">
              <span className="block text-sm font-medium text-gray-700 mb-2">Primary Description (Paragraph 1)</span>
              <textarea
                rows="4"
                value={doctor.about1 || ""}
                onChange={(e) => handleChange("about1", e.target.value)}
                placeholder="Share the primary biographical information..."
                className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-4 rounded-xl transition border outline-none resize-y"
              />
            </label>
            <label className="block">
              <span className="block text-sm font-medium text-gray-700 mb-2">Secondary Description (Paragraph 2)</span>
              <textarea
                rows="3"
                value={doctor.about2 || ""}
                onChange={(e) => handleChange("about2", e.target.value)}
                placeholder="Share additional details, philosophy, or personal notes..."
                className="w-full border-gray-200 bg-gray-50 focus:bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-4 rounded-xl transition border outline-none resize-y"
              />
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDoctors;