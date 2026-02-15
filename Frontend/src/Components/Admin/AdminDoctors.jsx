 import React, { useState } from "react";
import { Upload, Plus, Trash2, Save } from "lucide-react";

function AdminDoctors() {
  const [doctor, setDoctor] = useState({
    name: "Dr. Ananya Sharma",
    designation: "Senior Clinical Psychologist",
    experience: "15+ Years",
    fee: "₹1,200 / Session",
    languages: "Hindi, Gujarati, English",
    availability: "Appointment Based Only",
    about1: "",
    about2: "",
    phone: "",
    email: "",
    location: "",
    image: "",
    specializations: [
      "Anxiety & Panic Disorders",
      "Depression Counseling",
    ],
    education: [
      {
        title: "M.Phil in Clinical Psychology",
        institute: "Gujarat University",
      },
    ],
  });

  // Handle input change
  const handleChange = (field, value) => {
    setDoctor({ ...doctor, [field]: value });
  };

  // Handle image upload
  const handleImageUpload = (file) => {
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setDoctor({ ...doctor, image: imageUrl });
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

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10">

        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          Manage Doctor Profile
        </h2>

        {/* Special Note */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg mb-8">
          <p className="text-blue-900 font-semibold">
            ⚠ Important Note:
          </p>
          <p className="text-slate-700 text-sm mt-1">
            Any changes made here will automatically update and reflect on the
            frontend Doctor Profile page of your website. Please review all
            details carefully before saving.
          </p>
        </div>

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

        {/* Basic Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <input
            type="text"
            value={doctor.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Doctor Name"
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            value={doctor.designation}
            onChange={(e) => handleChange("designation", e.target.value)}
            placeholder="Designation"
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            value={doctor.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            placeholder="Experience"
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            value={doctor.fee}
            onChange={(e) => handleChange("fee", e.target.value)}
            placeholder="Consultation Fee"
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            value={doctor.languages}
            onChange={(e) => handleChange("languages", e.target.value)}
            placeholder="Languages"
            className="border rounded-lg p-3"
          />
          <input
            type="text"
            value={doctor.availability}
            onChange={(e) => handleChange("availability", e.target.value)}
            placeholder="Availability"
            className="border rounded-lg p-3"
          />
        </div>

        {/* About Section */}
        <div className="mb-10">
          <h3 className="font-semibold mb-3">About Doctor</h3>
          <textarea
            rows="4"
            value={doctor.about1}
            onChange={(e) => handleChange("about1", e.target.value)}
            placeholder="About paragraph 1"
            className="w-full border rounded-lg p-3 mb-4"
          />
          <textarea
            rows="4"
            value={doctor.about2}
            onChange={(e) => handleChange("about2", e.target.value)}
            placeholder="About paragraph 2"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Specializations */}
        <div className="mb-10">
          <h3 className="font-semibold mb-3">Specializations</h3>
          {doctor.specializations.map((item, index) => (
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
          <h3 className="font-semibold mb-3">Education & Certifications</h3>
          {doctor.education.map((edu, index) => (
            <div key={index} className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={edu.title}
                onChange={(e) =>
                  updateEducation(index, "title", e.target.value)
                }
                placeholder="Degree / Certification"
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

        {/* Save Button */}
        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition">
          <Save className="inline mr-2" size={18} />
          Save Doctor Profile
        </button>

      </div>
    </div>
  );
}

export default AdminDoctors;
