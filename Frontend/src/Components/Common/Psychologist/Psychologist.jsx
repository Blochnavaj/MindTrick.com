 import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaAward,
  FaLanguage,
  FaUserMd,
  FaCalendarCheck,
  FaMoneyBillWave,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE_URL;

function Psychologist() {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${API}/api/doctor`);
        setDoctor(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load doctor profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-gray-600">
          Loading Doctor Profile...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-red-500">{error}</p>
      </div>
    );
  }

  if (!doctor) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-6 md:px-16 py-16">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          
          {/* IMAGE SECTION */}
          <div className="lg:w-1/2 relative">
            <img
              src={
                doctor.image ||
                "https://via.placeholder.com/600x600?text=Doctor+Image"
              }
              alt={doctor.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {doctor.name}
              </h1>
              <p className="text-blue-200 text-lg mt-1">
                {doctor.designation}
              </p>
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="lg:w-1/2 p-8 md:p-12">
            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3">
                <FaUserMd className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Experience</p>
                  <p className="font-semibold">{doctor.experience}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Consultation Fee</p>
                  <p className="font-semibold">{doctor.fee}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaLanguage className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Languages</p>
                  <p className="font-semibold">{doctor.languages}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaCalendarCheck className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Availability</p>
                  <p className="font-semibold text-green-600">
                    {doctor.availability}
                  </p>
                </div>
              </div>
            </div>

            {/* About */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                About the Doctor
              </h2>
              <p className="text-slate-600 mb-4">
                {doctor.about1}
              </p>
              <p className="text-slate-600">
                {doctor.about2}
              </p>
            </section>

            {/* Specializations */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Specializations
              </h2>
              <ul className="list-disc list-inside text-slate-600 space-y-2">
                {doctor.specializations?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            {/* Contact */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">
                Contact Information
              </h2>

              <div className="space-y-4 text-slate-600">
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-blue-600" />
                  <span>{doctor.phone}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-blue-600" />
                  <span>{doctor.email}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-blue-600" />
                  <span>{doctor.location}</span>
                </div>
              </div>
            </section>

            {/* Appointment Notice */}
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <FaClock className="text-blue-600 mt-1" />
                <div>
                  <p className="font-semibold">
                    Appointment Notice
                  </p>
                  <p className="text-sm text-slate-600">
                    All consultations are strictly appointment-based only.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/contact")}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Education Section */}
        <div className="bg-slate-50 px-8 md:px-16 py-12">
          <h2 className="text-3xl font-bold text-center mb-10">
            Education & Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            {doctor.education?.map((edu, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <FaAward className="text-blue-600 text-3xl mx-auto mb-4" />
                <h3 className="font-semibold text-lg">
                  {edu.title}
                </h3>
                <p className="text-slate-600 text-sm mt-2">
                  {edu.institute}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Psychologist;