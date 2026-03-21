import React, { useEffect, useState } from "react";
import { Plus, Trash2, Save, MessageSquareQuote, Loader2, User } from "lucide-react";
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
      { _id: Date.now(), name: "", text: "", newItem: true },
      ...testimonials,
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
    if (!item.name || !item.text) {
      toast.error("Name and feedback text are required");
      return;
    }

    try {
      setLoadingId(item._id);

      if (item.newItem) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/feedback`, {
          name: item.name,
          text: item.text,
        });
        toast.success("Feedback added successfully ✨");
      } else {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/feedback/${item._id}`,
          {
            name: item.name,
            text: item.text,
          }
        );
        toast.success("Feedback updated successfully ✅");
      }

      fetchFeedback();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoadingId(null);
    }
  };

  const deleteFeedback = async (id, isNewItem) => {
    if (isNewItem) {
      setTestimonials(testimonials.filter((t) => t._id !== id));
      return;
    }

    try {
      setLoadingId(id);
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/feedback/${id}`);
      toast.success("Feedback deleted successfully 🗑️");
      fetchFeedback();
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 lg:p-10 relative overflow-hidden">

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-sky-50/60 rounded-bl-full -z-10"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <MessageSquareQuote className="text-sky-500" size={28} />
              Client Feedback
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg">
              Manage testimonials and feedback displayed on the live platform to build trust with new users.
            </p>
          </div>

          <button
            onClick={addTestimonial}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/10 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-sm active:scale-95 w-full sm:w-auto"
          >
            <Plus size={18} />
            Add Testimonial
          </button>
        </div>

        {/* Content Area */}
        {pageLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="animate-spin w-10 h-10 text-sky-500 mb-4" />
            <p className="font-medium text-slate-500">Loading feedback data...</p>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="py-16 text-center text-slate-500 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
            <MessageSquareQuote size={48} className="mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No feedback found</h3>
            <p>Click "Add Testimonial" to start featuring client experiences.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10">
            {testimonials.map((item, index) => (
              <div
                key={item._id}
                className={`group border rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative overflow-hidden ${item.newItem ? 'border-sky-300 ring-2 ring-sky-50' : 'border-slate-200 hover:border-sky-200'
                  }`}
              >
                {/* Active top border ribbon */}
                <div className={`absolute top-0 left-0 right-0 h-1 hidden sm:block ${item.newItem ? 'bg-sky-400' : 'bg-slate-200 group-hover:bg-sky-400'
                  } transition-colors`}></div>

                {/* Card Header */}
                <div className="flex items-center justify-between mb-5 pt-1">
                  <span className="inline-flex flex-col">
                    <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                      {item.newItem ? "New Entry" : `Feedback ${testimonials.length - index}`}
                    </span>
                  </span>

                  <button
                    onClick={() => deleteFeedback(item._id, item.newItem)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors focus:ring-2 focus:ring-red-200"
                    title="Delete Feedback"
                  >
                    {loadingId === item._id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Trash2 size={18} />
                    )}
                  </button>
                </div>

                {/* Inputs */}
                <div className="space-y-4 flex-1">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User size={16} className="text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleChange(item._id, "name", e.target.value)}
                      placeholder="Client Name"
                      className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none font-medium text-sm sm:text-base"
                    />
                  </div>

                  <textarea
                    rows="5"
                    value={item.text}
                    onChange={(e) => handleChange(item._id, "text", e.target.value)}
                    placeholder="Share the client's experience or feedback here..."
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all outline-none resize-none text-sm leading-relaxed"
                  />
                </div>

                {/* Save Action */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => saveFeedback(item)}
                    disabled={loadingId === item._id || !item.name || !item.text}
                    className={`w-full py-2.5 rounded-xl font-medium transition-all text-sm sm:text-base flex items-center justify-center gap-2 ${!item.name || !item.text
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : loadingId === item._id
                          ? "bg-sky-500 text-white cursor-wait opacity-80"
                          : "bg-sky-600 hover:bg-sky-700 text-white active:scale-[0.98] shadow-sm hover:shadow"
                      }`}
                  >
                    {loadingId === item._id ? (
                      <><Loader2 size={18} className="animate-spin" /> Saving...</>
                    ) : (
                      <><Save size={18} /> {item.newItem ? "Publish Feedback" : "Update Feedback"}</>
                    )}
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedbackSection;