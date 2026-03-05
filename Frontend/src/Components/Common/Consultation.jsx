 import React, { useEffect, useState } from "react";
import axios from "axios";

function Consultation() {

  const [settings, setSettings] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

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


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!settings?.web3FormsAccessKey) {
      alert("Web3Forms API key not configured");
      return;
    }

    setLoading(true);

    const formData = new FormData(e.target);

    try {

      const res = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {

        setShowPopup(true);

        e.target.reset();

      }

    } catch (error) {

      console.error("Submission error:", error);

    }

    setLoading(false);

  };

  return (
    <section className="py-20 px-6 md:px-16 bg-gray-50">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Book Your Consultation
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Schedule a confidential consultation with our specialist.
            Select your preferred meeting date and time.
          </p>

        </div>


        <div className="grid lg:grid-cols-3 gap-10">

          {/* FORM */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-10">

            <h3 className="text-2xl font-semibold mb-8 text-gray-800">
              Schedule Your Meeting
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              <input
                type="hidden"
                name="access_key"
                value={settings?.web3FormsAccessKey || ""}
              />

              {/* Name + Email */}
              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  className="w-full border rounded-lg px-4 py-3"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  className="w-full border rounded-lg px-4 py-3"
                />

              </div>


              {/* Phone + Case */}
              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  className="w-full border rounded-lg px-4 py-3"
                />

                <select
                  name="case_type"
                  className="w-full border rounded-lg px-4 py-3"
                >

                  <option value="">Select Consultation Type</option>
                  <option>Stress / Anxiety</option>
                  <option>Relationship Problems</option>
                  <option>Addiction Recovery</option>
                  <option>Depression</option>
                  <option>Personal Development</option>

                </select>

              </div>


              {/* Date + Time */}
              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="date"
                  name="meeting_date"
                  required
                  className="w-full border rounded-lg px-4 py-3"
                />

                <input
                  type="time"
                  name="meeting_time"
                  required
                  className="w-full border rounded-lg px-4 py-3"
                />

              </div>


              {/* Message */}
              <textarea
                name="message"
                rows="4"
                placeholder="Describe your problem briefly..."
                required
                className="w-full border rounded-lg px-4 py-3"
              />


              {/* Privacy */}
              <div className="bg-green-50 p-4 rounded-lg text-sm text-green-700">
                🔒 Your consultation details remain 100% confidential.
              </div>


              {/* Button */}
              <button
                type="submit"
                disabled={loading || !settings}
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-full font-semibold shadow-lg"
              >

                {loading
                  ? "Scheduling..."
                  : settings?.consultationCTA || "Schedule Consultation"}

              </button>

            </form>

          </div>


          {/* RIGHT SIDE */}
          <div className="space-y-8">

            <div className="bg-white rounded-3xl shadow-xl p-8">

              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                Need Immediate Help?
              </h3>

              <div className="space-y-4 text-gray-600">

                <p>📞 {settings?.phonePrimary}</p>

                <p>📧 {settings?.email}</p>

                <p>⏰ {settings?.availability}</p>

              </div>

              <a
                href={`tel:${settings?.phonePrimary}`}
                className="mt-6 block text-center w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
              >
                Call Now
              </a>

            </div>


            <div className="bg-blue-50 rounded-3xl shadow-lg p-8">

              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                Why Choose Mind Trick Clinic?
              </h3>

              <ul className="space-y-4 text-gray-600">

                {settings?.whyChooseUs?.map((item, index) => (
                  <li key={index}>✔ {item}</li>
                ))}

              </ul>

            </div>

          </div>

        </div>

      </div>


      {/* SUCCESS POPUP */}
      {showPopup && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md text-center">

            <h3 className="text-2xl font-bold text-green-600 mb-4">
              Meeting Scheduled
            </h3>

            <p className="text-gray-600 mb-6">
              Your consultation has been successfully scheduled.
              You will receive confirmation on WhatsApp shortly.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="bg-blue-600 text-white px-6 py-3 rounded-full"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </section>
  );
}

export default Consultation;