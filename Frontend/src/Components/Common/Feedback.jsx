 import React, { useState } from "react";
 
const testimonials = [
  {
    name: "Anjali Sharma",
    text: "The sessions helped me understand myself better. I feel calmer and more confident now.",
    highlighted: true,
  },
  {
    name: "Rahul Mehta",
    text: "Very supportive and patient-friendly approach. I felt heard and understood.",
  },
  {
    name: "Pooja Verma",
    text: "A safe and comfortable space to talk openly. Highly recommended.",
  },
  {
    name: "Amit Patel",
    text: "Professional, warm, and effective therapy sessions. Truly grateful.",
  },
  {
    name: "Neha Singh",
    text: "Helped me manage anxiety and overthinking. The experience was reassuring.",
  },
  {
    name: "Karan Joshi",
    text: "Simple explanations and practical guidance that actually worked for me.",
  },
];

function Feedback() {
  const [expanded, setExpanded] = useState(false);

  const visibleTestimonials = expanded ? testimonials : testimonials.slice(0, 4);

  return (
    <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patient Feedback
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Real experiences from patients who trusted us with their mental well-being.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          className={`grid gap-8 transition-all duration-700 ease-in-out
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`}
        >
          {visibleTestimonials.map((item, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 bg-white
              ${item.highlighted ? "border-2 border-blue-300 bg-blue-50" : "border border-gray-200"}
              animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
 
              {/* Testimonial Text */}
              <p className="text-gray-700 text-base leading-relaxed mb-4 italic">
                {item.text}
              </p>

              {/* Name */}
              <h4 className="text-gray-900 font-semibold text-base">
                — {item.name}
              </h4>
            </div>
          ))}
        </div>

        {/* Show More / Less Button */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="px-8 py-3 rounded-full text-base font-semibold
            bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700
            transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300
            transform hover:scale-105"
            aria-expanded={expanded}
            aria-label={expanded ? "Show fewer testimonials" : "Show more testimonials"}
          >
            {expanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Feedback;