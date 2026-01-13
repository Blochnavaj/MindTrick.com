 import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assets } from "../../assets/assets";

const slides = [
  {
    title: "Why Choose Online Therapy?",
    description:
      " In today’s fast-paced world, finding time for your mental well-being shouldn’t be difficult. Our online counseling sessions make it easy and safe to talk with a psychologist anytime, from anywhere. In today’s fast-paced world, finding time for your mental well-being shouldn’t be difficult. Our online counseling sessions make it easy and safe to talk with a psychologist anytime, from anywhere.",
    image:
    assets.picture
  },
  {
    title: "Private & Confidential",
    description:
       " Your privacy is our top priority. All counseling sessions are conducted through secure platforms to ensure complete confidentiality. Share your thoughts freely in a safe, trusted, and judgment-free environment.",
    image:
   "https://media.istockphoto.com/id/1363659665/vector/psychologist-doctor-online-consultation-psychotherapy-practice-psychological-help.jpg?s=612x612&w=0&k=20&c=NDy1JzeXlWjX42ofCj4mXcygSLBf4bpNvMkJ_-DdRJQ="
  },
  {
    title: "Flexible & Convenient",
    description:
       " Access professional mental health support from anywhere, at a time that suits your schedule. No travel, no waiting rooms—just seamless online sessions from the comfort of your home. Designed to fit effortlessly into your daily life.",
    image:
       "https://static.vecteezy.com/system/resources/previews/003/009/919/non_2x/online-therapy-and-counselling-under-stress-and-depression-vector.jpg"
  },
];

function ModeWork() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Online Counseling?
        </h2>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              {slides[current].title}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-8">
              {slides[current].description}
            </p>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-gray-100 transition"
              >
                <ChevronLeft />
              </button>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition"
              >
                <ChevronRight />
              </button>
            </div>

            {/* Indicator */}
            <p className="mt-6 text-sm text-gray-500">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={slides[current].image}
                alt="Online Counseling"
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ModeWork;
