 import React from "react";
import { useNavigate } from "react-router-dom";

function ServicesHero({
  title = "Mind Trick Clinic",
  description = "Professional psychological counseling to help individuals overcome stress, anxiety, and emotional challenges in a safe and confidential environment.",
  primaryButtonText = "Book Consultation",
  secondaryButtonText = "Contact Us",
  onPrimaryClick,
  onSecondaryClick,
}) {
  const navigate = useNavigate();

  const handlePrimary = () => {
    if (onPrimaryClick) return onPrimaryClick();
    navigate("/appointment");
  };

  const handleSecondary = () => {
    if (onSecondaryClick) return onSecondaryClick();
    navigate("/contact");
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto text-center">

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
          {title}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-10">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">

          {/* Primary Button */}
          <button
            onClick={handlePrimary}
            className="px-7 py-3 rounded-full border border-gray-900 text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition duration-300"
          >
            {primaryButtonText}
          </button>

          {/* Secondary Button */}
          <button
            onClick={handleSecondary}
            className="px-7 py-3 rounded-full bg-blue-200 text-gray-900 font-medium hover:bg-blue-300 transition duration-300"
          >
            {secondaryButtonText}
          </button>

        </div>
      </div>
    </section>
  );
}

export default ServicesHero;