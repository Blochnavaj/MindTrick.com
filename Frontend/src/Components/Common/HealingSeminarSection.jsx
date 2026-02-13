import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

function HealingSeminarSection() {
  const [showMore, setShowMore] = useState(false);

  const navigate = useNavigate();

  return (
    <section className="bg-[#f4f6f9] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* ================= TOP SECTION ================= */}
        <div className="flex flex-col lg:flex-row items-center gap-14">

          {/* Left Content */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Healing Through Understanding
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6 text-justify">
              In my practice, I offer a safe, confidential, and non-judgmental 
              space where clients can express themselves freely and work through 
              their thoughts and emotions. I use evidence-based approaches such 
              as cognitive behavioral therapy (CBT), talk therapy, mindfulness, 
              and positive psychology techniques, tailoring each session to the 
              unique needs of the individual.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed text-justify">
              My goal is not only to treat symptoms but to help my clients build 
              resilience, discover their strengths, and create meaningful change 
              in their lives. Whether you're going through a difficult phase or 
              simply seeking clarity and personal growth, I am here to support 
              you on your journey.
            </p>

            <button onClick={() => navigate("/contact")} className="mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-full shadow-lg">
              Contact Us →
            </button>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2">
            <img
              src={assets.s1}
              alt="Therapy Session"
              className="rounded-3xl shadow-xl w-full object-cover"
            />
          </div>
        </div>


        {/* ================= BOTTOM SECTION ================= */}
        <div className="flex flex-col lg:flex-row items-start gap-14">

          {/* Left Image Grid */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <img
              src={assets.s2}
              alt=""
              className="rounded-2xl shadow-lg col-span-2 object-cover"
            />
            
            
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
              Seminar And Workshops
            </h2>

            <p className="text-gray-600 leading-relaxed mb-5 text-justify">
              I regularly conduct seminars and workshops focused on mental health 
              awareness, emotional intelligence, stress management, and student 
              wellbeing. These sessions are designed to be interactive, practical, 
              and empowering.
            </p>

            <p className="text-gray-600 leading-relaxed mb-5 text-justify">
              Over the years, I have collaborated with schools, colleges, and 
              community organizations to provide structured mental health programs 
              that promote psychological resilience and self-growth.
            </p>

            {showMore && (
              <p className="text-gray-600 leading-relaxed mb-5 text-justify transition-all duration-500">
                My workshops often include guided activities, real-life case 
                discussions, mindfulness practices, and open Q&A sessions to 
                create a safe environment for sharing and learning. I strongly 
                believe that early awareness and education can significantly 
                reduce stigma and encourage individuals to seek help without fear.
              </p>
            )}

            <button
              onClick={() => setShowMore(!showMore)}
              className="text-blue-600 font-semibold hover:underline"
            >
              {showMore ? "Show Less" : "Show More"}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HealingSeminarSection;
