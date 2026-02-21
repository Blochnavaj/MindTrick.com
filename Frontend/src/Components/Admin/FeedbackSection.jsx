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
      const res = await axios.get("http://localhost:3000/api/feedback");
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
        await axios.post("http://localhost:3000/api/feedback", {
          name: item.name,
          text: item.text,
        });
        toast.success("Feedback added successfully");
      } else {
        await axios.put(
          `http://localhost:3000/api/feedback/${item._id}`,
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
      await axios.delete(`http://localhost:3000/api/feedback/${id}`);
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
    <div className="w-full min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <div className="flex justify-between mb-8">
          <h2 className="text-2xl font-bold">Manage Client Feedback</h2>
          <button
            onClick={addTestimonial}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            <Plus size={18} />
            Add Feedback
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div key={item._id} className="border rounded-xl p-6 bg-gray-50">
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold">Feedback {index + 1}</h3>
                {!item.newItem && (
                  <button
                    onClick={() => deleteFeedback(item._id)}
                    className="text-red-500"
                  >
                    {loadingId === item._id ? "..." : <Trash2 size={16} />}
                  </button>
                )}
              </div>

              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  handleChange(item._id, "name", e.target.value)
                }
                placeholder="Client Name"
                className="w-full border rounded p-2 mb-3"
              />

              <textarea
                rows="4"
                value={item.text}
                onChange={(e) =>
                  handleChange(item._id, "text", e.target.value)
                }
                placeholder="Feedback"
                className="w-full border rounded p-2 mb-3"
              />

              <button
                onClick={() => saveFeedback(item)}
                className="w-full bg-green-600 text-white py-2 rounded"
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