import React from "react";

function Consultation() {
  return (
    <section   className="  py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Get Your Consultation
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Don’t wait. The sooner you call, the sooner we can begin helping you.
            All consultations are completely free and confidential.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* ================= FORM SECTION ================= */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8">

            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Request Your Case Evaluation
            </h3>

            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="space-y-6"
            >
              {/* Web3Forms Key */}
              <input
                type="hidden"
                name="access_key"
                value="YOUR_ACCESS_KEY"
              />

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  required
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  required
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  required
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="text"
                  name="case_type"
                  placeholder="Type of Case"
                  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <textarea
                name="message"
                rows="5"
                placeholder="Tell Us About Your Case..."
                required
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              ></textarea>

              <div className="bg-green-50 p-4 rounded-lg text-sm text-green-700">
                🔒 Your information is protected and kept confidential.
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-full font-semibold shadow-lg"
              >
                Get My Consultation
              </button>
            </form>
          </div>


          {/* ================= RIGHT SIDE ================= */}
          <div className="space-y-8">

            {/* Contact Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                Need Help Right Now?
              </h3>

              <div className="space-y-4 text-gray-600">
                <p>📞 +91 98765 43210</p>
                <p>📧 mindfulnessinsights@gmail.com</p>
                <p>⏰ Available 24/7</p>
              </div>

              <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition">
                Call Now For Free Consultation
              </button>
            </div>

            {/* Why Choose Us */}
            <div className="bg-blue-50 rounded-3xl shadow-lg p-8">
              <h3 className="text-xl font-semibold mb-6 text-gray-800">
                Why Choose Us?
              </h3>

              <ul className="space-y-4 text-gray-600">
                <li>✔ 05+ Years of Experience</li>
                <li>✔ Confidential & Secure</li>
                <li>✔ 24/7 Emergency Support</li>
                <li>✔ Seminar and Workshops</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Consultation;
