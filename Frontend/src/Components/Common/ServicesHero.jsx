import React from "react";
import { useNavigate } from "react-router-dom";

function ServicesHero({
  title,
  description,
  primaryButtonText,
  secondaryButtonText,
  onPrimaryClick,
  onSecondaryClick,
}) {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gray-100 py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
          {title}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-8">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          
          {/* Primary Button (Outline Style) */}
          <button
            onClick={onPrimaryClick}
            className="px-6 py-3 rounded-full border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition duration-300"
          >
            {primaryButtonText}
          </button>

          {/* Secondary Button (Filled Style) */}
          <button
            onClick={onSecondaryClick}
            className="px-6 py-3 rounded-full bg-blue-200 text-gray-900 hover:bg-blue-300 transition duration-300"
          >
            {secondaryButtonText}
          </button>

        </div>
      </div>
    </section>
  );
}

export default ServicesHero;
