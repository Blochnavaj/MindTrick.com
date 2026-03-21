import React, { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, Edit, Plus, X } from "lucide-react";
import toast from "react-hot-toast";

function AdminFAQAdd() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [category, setCategory] = useState("right"); // ✅ NEW
  const [faqs, setFaqs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/faq`);
      setFaqs(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch FAQs");
    }
  };

  const resetForm = () => {
    setQuestion("");
    setAnswer("");
    setCategory("right");
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${import.meta.env.VITE_API_BASE_URL}/api/faq/${editId}`, {
          question,
          answer,
          category,
        });
        toast.success("FAQ Updated Successfully ✅");
      } else {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/faq`, {
          question,
          answer,
          category,
        });
        toast.success("FAQ Added Successfully 🎉");
      }

      fetchFAQs();
      resetForm();
    } catch (error) {
      toast.error("Something went wrong ❌");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/api/faq/${id}`);
      toast.success("FAQ Deleted 🗑️");
      fetchFAQs();
    } catch (error) {
      toast.error("Delete failed ❌");
    }
  };

  const handleEdit = (faq) => {
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setCategory(faq.category); // ✅ preload category
    setEditId(faq._id);
    setShowForm(true);
  };

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Manage FAQs
            </h2>
            <p className="text-sm text-gray-500 mt-1">Add, edit, and organize frequently asked questions.</p>
          </div>

          <button
            onClick={() => {
              if (showForm && editId) resetForm();
              else setShowForm(!showForm);
            }}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow active:scale-95 w-full sm:w-auto"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm && editId ? "Cancel Edit" : showForm ? "Close Form" : "Add New FAQ"}
          </button>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="bg-gray-50/80 p-6 sm:p-8 rounded-2xl border border-gray-100 mb-10 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Question
                  </label>
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="e.g., How do I reset my password?"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Answer
                  </label>
                  <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows="4"
                    placeholder="Provide a clear and concise answer..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none resize-y"
                    required
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    FAQ Position
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none cursor-pointer"
                  >
                    <option value="left">Left Column</option>
                    <option value="right">Right Column</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white font-medium px-8 py-3 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  {editId ? "Save Changes" : "Publish FAQ"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {faqs.length === 0 && !showForm ? (
            <div className="col-span-full py-12 text-center text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <p>No FAQs added yet. Click "Add New FAQ" to get started.</p>
            </div>
          ) : (
            faqs.map((faq) => (
              <div
                key={faq._id}
                className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300 flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gray-200 group-hover:bg-indigo-400 transition-colors"></div>

                <div className="flex justify-between items-start mb-3 gap-4 pl-2">
                  <h4 className="font-semibold text-lg text-gray-900 leading-snug">
                    {faq.question}
                  </h4>
                  <span
                    className={`text-xs px-3 py-1 font-medium rounded-full whitespace-nowrap border ${faq.category === "left"
                        ? "bg-blue-50 text-blue-700 border-blue-100"
                        : "bg-purple-50 text-purple-700 border-purple-100"
                      }`}
                  >
                    {faq.category === "left" ? "Left" : "Right"}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6 pl-2 flex-grow">
                  {faq.answer}
                </p>

                <div className="flex justify-end gap-2 mt-auto pt-4 border-t border-gray-50">
                  <button
                    onClick={() => handleEdit(faq)}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Edit FAQ"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(faq._id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete FAQ"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminFAQAdd;