 import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE_URL;

function HealingSeminarSection() {
  const [topSection, setTopSection] = useState(null);
  const [bottomSection, setBottomSection] = useState(null);
  const [showMore, setShowMore] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSections();
  }, []);

  const fetchSections = async () => {
    try {
      const { data } = await axios.get(`${API}/api/healing-section`);
      
      const top = data.find(sec => sec.sectionType === "top");
      const bottom = data.find(sec => sec.sectionType === "bottom");

      setTopSection(top);
      setBottomSection(bottom);

    } catch (error) {
      console.log(error);
    }
  };

  if (!topSection || !bottomSection) return null;

  return (
    <section className="bg-[#f4f6f9] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* ================= TOP SECTION ================= */}
        <div className="flex flex-col lg:flex-row items-center gap-14">

          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              {topSection.title}
            </h2>

            {topSection.paragraphs?.map((para, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg leading-relaxed mb-6 text-justify"
              >
                {para}
              </p>
            ))}

            {topSection.buttonText && (
              <button
                onClick={() => navigate(topSection.buttonLink || "/")}
                className="mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-full shadow-lg"
              >
                {topSection.buttonText} →
              </button>
            )}
          </div>

          <div className="lg:w-1/2">
            {topSection.image && (
              <img
                src={topSection.image}
                alt="top"
                className="rounded-3xl shadow-xl w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="flex flex-col lg:flex-row items-start gap-14">

          <div className="lg:w-1/2">
            {bottomSection.image && (
              <img
                src={bottomSection.image}
                alt="bottom"
                className="rounded-2xl shadow-lg w-full object-cover"
              />
            )}
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
              {bottomSection.title}
            </h2>

            {bottomSection.paragraphs?.slice(0, showMore ? bottomSection.paragraphs.length : 2)
              .map((para, index) => (
                <p
                  key={index}
                  className="text-gray-600 leading-relaxed mb-5 text-justify"
                >
                  {para}
                </p>
            ))}

            {bottomSection.paragraphs?.length > 2 && (
              <button
                onClick={() => setShowMore(!showMore)}
                className="text-blue-600 font-semibold hover:underline"
              >
                {showMore ? "Show Less" : "Show More"}
              </button>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

export default HealingSeminarSection;