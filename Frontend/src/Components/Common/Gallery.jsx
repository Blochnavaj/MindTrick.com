import React from "react";
import { assets } from "../../assets/assets";

function Gallery() {
  return (
    <section className="bg-[#f4f6f9] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Gallery
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Over the years, I have worked with individuals from diverse 
            backgrounds, including children, adolescents, adults, and families, 
            both in clinical settings and community programs.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {[assets.s1, assets.s2, assets.s3, assets.s4, assets.s5, assets.s6].map(
            (img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg group"
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            )
          )}

        </div>

      </div>
    </section>
  );
}

export default Gallery;
