import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Feedback() {
  const [testimonials, setTestimonials] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchFeedback = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`);
        setTestimonials(res.data);
      } catch (error) {
        toast.error("Failed to load feedback");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  const visibleTestimonials = expanded
    ? testimonials
    : testimonials.slice(0, 4);

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Patient Feedback</h2>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTestimonials.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl p-6 shadow-lg bg-white border"
            >
              <p className="text-gray-700 italic mb-4">
                {item.text}
              </p>
              <h4 className="font-semibold">
                — {item.name}
              </h4>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="px-8 py-3 rounded-full bg-blue-600 text-white"
          >
            {expanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Feedback;