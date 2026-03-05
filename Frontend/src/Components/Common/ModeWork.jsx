import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ModeWork() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);

  // 🔥 Fetch slides from backend  
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/how-it-works`)
      .then((res) => res.json())
      .then((data) => {
        setSlides(data);
      })
      .catch((err) => console.log(err));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  if (slides.length === 0) return null;

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Online Counseling?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              {slides[current].title}
            </h3>

            <p className="text-gray-600 leading-relaxed mb-8">
              {slides[current].description}
            </p>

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

            <p className="mt-6 text-sm text-gray-500">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </p>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={slides[current].image}
                alt="Slide"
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
