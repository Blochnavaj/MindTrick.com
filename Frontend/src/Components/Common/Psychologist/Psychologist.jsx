 import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaAward,
  FaLanguage,
  FaUserMd,
  FaCalendarCheck,
  FaMoneyBillWave
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";


function Psychologist() {

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-6 md:px-16 py-16">
      
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row">

          {/* LEFT SIDE - IMAGE */}
          <div className="lg:w-1/2 relative">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2"
              alt="Dr. Ananya Sharma"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Dr. Ananya Sharma
              </h1>
              <p className="text-blue-200 text-lg mt-1">
                Senior Clinical Psychologist
              </p>
            </div>
          </div>

          {/* RIGHT SIDE - DETAILS */}
          <div className="lg:w-1/2 p-8 md:p-12">

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              
              <div className="flex items-center gap-3">
                <FaUserMd className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Experience</p>
                  <p className="font-semibold">15+ Years</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaMoneyBillWave className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Consultation Fee</p>
                  <p className="font-semibold">₹1,200 / Session</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaLanguage className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Languages</p>
                  <p className="font-semibold">Hindi, Gujarati, English</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaCalendarCheck className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm text-slate-500">Availability</p>
                  <p className="font-semibold text-green-600">
                    Appointment Based Only
                  </p>
                </div>
              </div>
            </div>

            {/* About Doctor */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                About the Doctor
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Dr. Ananya Sharma is a highly experienced Clinical Psychologist
                with more than 15 years of practice in mental health care,
                emotional wellness, and behavioral therapy. She focuses on
                evidence-based therapeutic approaches and compassionate
                treatment plans tailored to each patient.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Her areas of expertise include anxiety disorders, depression,
                stress management, trauma counseling, and relationship therapy.
                She believes in building a safe and confidential space for
                individuals to heal and grow.
              </p>
            </section>

            {/* Specializations */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                Specializations
              </h2>
              <ul className="list-disc list-inside text-slate-600 space-y-2">
                <li>Anxiety & Panic Disorders</li>
                <li>Depression Counseling</li>
                <li>Couple & Relationship Therapy</li>
                <li>Child & Adolescent Therapy</li>
                <li>Stress & Workplace Burnout</li>
              </ul>
            </section>

            {/* Contact Info */}
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-800 mb-4">
                Contact Information
              </h2>

              <div className="space-y-4 text-slate-600">
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-blue-600" />
                  <span>+91 98765 43210</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-blue-600" />
                  <span>dr.ananya@mindtrickclinic.com</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-blue-600" />
                  <span>Ahmedabad, Gujarat, India</span>
                </div>
              </div>
            </section>

            {/* Appointment Note */}
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <FaClock className="text-blue-600 mt-1" />
                <div>
                  <p className="font-semibold text-slate-800">
                    Appointment Notice
                  </p>
                  <p className="text-slate-600 text-sm">
                    All consultations are strictly appointment-based only.
                    Walk-ins are not accepted. Please book your session in
                    advance to ensure availability.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button onClick={() => navigate("/contact")} className="mt-8 w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold shadow-lg">
              Book Appointment
            </button>

          </div>
        </div>

        {/* Education & Certifications */}
        <div className="bg-slate-50 px-8 md:px-16 py-12">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
            Education & Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <FaAward className="text-blue-600 text-3xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                M.Phil in Clinical Psychology
              </h3>
              <p className="text-slate-600 text-sm mt-2">
                Gujarat University
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <FaAward className="text-blue-600 text-3xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                Cognitive Behavioral Therapy (CBT)
              </h3>
              <p className="text-slate-600 text-sm mt-2">
                Certified Practitioner
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <FaAward className="text-blue-600 text-3xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                Trauma & Grief Counseling
              </h3>
              <p className="text-slate-600 text-sm mt-2">
                Advanced Certification
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Psychologist;
