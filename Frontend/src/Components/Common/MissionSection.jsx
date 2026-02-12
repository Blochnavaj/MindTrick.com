 import React from "react";
import { assets } from "../../assets/assets";

function MissionSection() {
  return (
    <section className="py-20 px-6 md:px-16 bg-[#f9fafb]">
      
      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Our Mission
        </h1>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-justify">
          Over the years, I have worked with individuals from diverse 
          backgrounds, including children, adolescents, adults, and families, 
          both in clinical settings and community programs. My approach is 
          empathetic, patient, and collaborative — I see therapy as a 
          partnership where we work together to understand, heal, and grow.
        </p>
      </div>

      {/* Images Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
        
        {/* Image 1 */}
        <div className="w-full md:w-1/3">
          <img
            src={assets.s1}
            alt="Therapy Session"
            className="rounded-2xl shadow-lg w-full object-cover h-[350px]"
          />
        </div>

        {/* Image 2 (Thoda niche) */}
        <div className="w-full md:w-1/3 mt-8 md:mt-16">
          <img
            src={assets.s2}
            alt="Counseling Discussion"
            className="rounded-2xl shadow-xl w-full object-cover h-[380px]"
          />
        </div>

        {/* Image 3 */}
        <div className="w-full md:w-1/3">
          <img
            src={assets.s3}
            alt="Mental Health Support"
            className="rounded-2xl shadow-lg w-full object-cover h-[350px]"
          />
        </div>

      </div>
    </section>
  );
}

export default MissionSection;
