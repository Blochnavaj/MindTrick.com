 import React, { useState, useEffect } from "react";
import { Upload, Plus, Trash2, Save } from "lucide-react";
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

  // ✅ Fetch doctor on load
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${API}/api/doctor`);
        setDoctor(res.data);
      } catch (error) {
        toast.error("Failed to load doctor data");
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
        image: URL.createObjectURL(file),
      });
    }
  };

  // Specializations
  const addSpecialization = () => {
    setDoctor({
      ...doctor,
      specializations: [...doctor.specializations, ""],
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
      education: [...doctor.education, { title: "", institute: "" }],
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

  // ✅ Save Doctor API
  const handleSave = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      Object.keys(doctor).forEach((key) => {
        if (key === "specializations" || key === "education") {
          formData.append(key, JSON.stringify(doctor[key]));
        } else if (key !== "image") {
          formData.append(key, doctor[key]);
        }
      });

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
      console.error(error);
      toast.error("Failed to update doctor profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10">

        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Manage Doctor Profile
        </h2>

        {/* Image Upload */}
        <div className="mb-10">
          <label className="block font-semibold mb-2">Doctor Image</label>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 transition">
            <Upload className="w-8 h-8 text-gray-500 mb-2" />
            <span className="text-sm text-gray-600">
              Click to upload doctor image
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files[0])}
              className="hidden"
            />
          </label>

          {doctor.image && (
            <div className="mt-4">
              <img
                src={doctor.image}
                alt="Preview"
                className="h-48 object-cover rounded-xl"
              />
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {[
            "name",
            "designation",
            "experience",
            "fee",
            "languages",
            "availability",
            "phone",
            "email",
            "location",
          ].map((field) => (
            <input
              key={field}
              type="text"
              value={doctor[field] || ""}
              onChange={(e) => handleChange(field, e.target.value)}
              placeholder={field}
              className="border rounded-lg p-3"
            />
          ))}
        </div>

        {/* About */}
        <div className="mb-10">
          <textarea
            rows="4"
            value={doctor.about1 || ""}
            onChange={(e) => handleChange("about1", e.target.value)}
            placeholder="About paragraph 1"
            className="w-full border rounded-lg p-3 mb-4"
          />
          <textarea
            rows="4"
            value={doctor.about2 || ""}
            onChange={(e) => handleChange("about2", e.target.value)}
            placeholder="About paragraph 2"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Specializations */}
        <div className="mb-10">
          {doctor.specializations?.map((item, index) => (
            <div key={index} className="flex gap-3 mb-3">
              <input
                type="text"
                value={item}
                onChange={(e) =>
                  updateSpecialization(index, e.target.value)
                }
                className="flex-1 border rounded-lg p-3"
              />
              <button
                onClick={() => deleteSpecialization(index)}
                className="text-red-500"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button
            onClick={addSpecialization}
            className="flex items-center gap-2 text-blue-600"
          >
            <Plus size={16} />
            Add Specialization
          </button>
        </div>

        {/* Education */}
        <div className="mb-10">
          {doctor.education?.map((edu, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={edu.title}
                onChange={(e) =>
                  updateEducation(index, "title", e.target.value)
                }
                placeholder="Degree"
                className="border rounded-lg p-3"
              />
              <input
                type="text"
                value={edu.institute}
                onChange={(e) =>
                  updateEducation(index, "institute", e.target.value)
                }
                placeholder="Institute"
                className="border rounded-lg p-3"
              />
            </div>
          ))}
          <button
            onClick={addEducation}
            className="flex items-center gap-2 text-blue-600"
          >
            <Plus size={16} />
            Add Education
          </button>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
        >
          <Save className="inline mr-2" size={18} />
          {loading ? "Saving..." : "Save Doctor Profile"}
        </button>

      </div>
    </div>
  );
}

export default AdminDoctors;