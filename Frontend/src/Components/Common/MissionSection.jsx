import React, { useEffect, useState } from "react";
import axios from "axios";

function MissionSection() {


  const API = import.meta.env.VITE_API_BASE_URL;

  const [mission, setMission] = useState(null);

  useEffect(() => {
    const fetchMission = async () => {
      try {
        const { data } = await axios.get(`${API}/api/mission`);
        setMission(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMission();
  }, []);

  if (!mission) return null;

  return (
    <section className="py-20 px-6 md:px-16 bg-[#f9fafb]">
      
      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          {mission.title}
        </h1>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed text-justify">
          {mission.description}
        </p>
      </div>

      {/* Images Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
        
        {mission.images?.slice(0, 3).map((img, index) => (
          <div
            key={index}
            className={`w-full md:w-1/3 ${index === 1 ? "mt-8 md:mt-16" : ""}`}
          >
            <img
              src={img}
              alt={`Mission ${index}`}
              className={`rounded-2xl ${
                index === 1 ? "shadow-xl h-[380px]" : "shadow-lg h-[350px]"
              } w-full object-cover`}
            />
          </div>
        ))}

      </div>
    </section>
  );
}

export default MissionSection;