import React, { useEffect, useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function FeedbackSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  const fetchFeedback = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`);
      setTestimonials(res.data);
    } catch (error) {
      toast.error("Failed to fetch feedback");
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const addTestimonial = () => {
    setTestimonials([
      ...testimonials,
      { _id: Date.now(), name: "", text: "", newItem: true },
    ]);
  };

  const handleChange = (id, field, value) => {
    setTestimonials(
      testimonials.map((item) =>
        item._id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const saveFeedback = async (item) => {
    try {
      setLoadingId(item._id);

      if (item.newItem) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`, {
          name: item.name,
          text: item.text,
        });
        toast.success("Feedback added successfully");
      } else {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/feedback/${item._id}`,
          {
            name: item.name,
            text: item.text,
          }
        );
        toast.success("Feedback updated successfully");
      }

      fetchFeedback();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoadingId(null);
    }
  };

  const deleteFeedback = async (id) => {
    try {
      setLoadingId(id);
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/feedback/${id}`);
      toast.success("Deleted successfully");
      fetchFeedback();
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setLoadingId(null);
    }
  };

  if (pageLoading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="w-full">

      <div className="max-w-7xl mx-auto bg-white rounded-xl lg:rounded-2xl shadow-sm lg:shadow-md p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            Manage Client Feedback
          </h2>

          <button
            onClick={addTestimonial}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition w-full sm:w-auto text-sm sm:text-base"
          >
            <Plus size={18} />
            Add Feedback
          </button>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">

          {testimonials.map((item, index) => (
            <div
              key={item._id}
              className="border rounded-xl lg:rounded-2xl p-4 sm:p-5 bg-gray-50 shadow-sm flex flex-col transition hover:shadow-md"
            >

              {/* Top Section */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm sm:text-base">
                  Feedback {index + 1}
                </h3>

                {!item.newItem && (
                  <button
                    onClick={() => deleteFeedback(item._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    {loadingId === item._id ? "..." : <Trash2 size={16} />}
                  </button>
                )}
              </div>

              {/* Name Input */}
              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  handleChange(item._id, "name", e.target.value)
                }
                placeholder="Client Name"
                className="w-full border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 outline-none mb-3"
              />

              {/* Feedback Text */}
              <textarea
                rows="4"
                value={item.text}
                onChange={(e) =>
                  handleChange(item._id, "text", e.target.value)
                }
                placeholder="Feedback"
                className="w-full border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 outline-none mb-4"
              />

              {/* Save Button */}
              <button
                onClick={() => saveFeedback(item)}
                className="mt-auto w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition text-sm sm:text-base"
              >
                {loadingId === item._id ? "Saving..." : "Save"}
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeedbackSection;