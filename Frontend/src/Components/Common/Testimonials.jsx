import React, { useEffect, useState } from "react";
import axios from "axios";

function Testimonials() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/stats`);
        setStats(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-lg font-medium">
        Loading...
      </div>
    );
  }

  return (
    <section className="w-full py-14 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Testimonials
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item) => (
            <div key={item._id} className="flex flex-col items-center gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 object-contain"
              />
              <h2 className="text-xl font-semibold">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 max-w-[220px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
