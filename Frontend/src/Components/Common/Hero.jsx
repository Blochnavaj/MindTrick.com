 import React from "react";
import { assets } from "../../assets/assets";

function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-gray-900">
            Your Mental Wellness, <br className="hidden sm:block" />
            From the Comfort of Home
          </h1>

          <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
            Professional online counseling tailored to your needs — accessible,
            confidential, and compassionate.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
              Online Appointment
            </button>

            <button className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition">
              Login / Register
            </button>

            <button className="px-6 py-3 text-gray-700 font-medium hover:text-indigo-600 transition">
              Explore Our Services →
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={assets.hero}
            alt="Mental wellness illustration"
            className="w-full max-w-md sm:max-w-lg lg:max-w-xl object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
