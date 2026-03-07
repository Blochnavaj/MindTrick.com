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

      <div className="max-w-6xl mx-auto bg-white rounded-xl lg:rounded-2xl shadow-sm lg:shadow-md p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
            Manage FAQs
          </h2>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition w-full sm:w-auto text-sm sm:text-base"
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close" : "Add FAQ"}
          </button>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border shadow-sm mb-8">
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Question */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Question
                </label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-sky-400 outline-none"
                  required
                />
              </div>

              {/* Answer */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Answer
                </label>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  rows="4"
                  className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-sky-400 outline-none"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  FAQ Position
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-sky-400 outline-none"
                >
                  <option value="left">Left Side</option>
                  <option value="right">Right Side</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg transition text-sm sm:text-base"
              >
                {editId ? "Update FAQ" : "Save FAQ"}
              </button>

            </form>
          </div>
        )}

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-5 lg:gap-6">

          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="bg-gray-50 p-4 sm:p-5 rounded-xl border shadow-sm hover:shadow-md transition flex flex-col"
            >

              <div className="flex justify-between items-start mb-2 gap-3">
                <h4 className="font-semibold text-base sm:text-lg text-gray-800">
                  {faq.question}
                </h4>

                <span
                  className={`text-xs px-3 py-1 rounded-full whitespace-nowrap ${faq.category === "left"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-purple-100 text-purple-600"
                    }`}
                >
                  {faq.category}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">
                {faq.answer}
              </p>

              <div className="flex justify-end gap-4 mt-auto">
                <button
                  onClick={() => handleEdit(faq)}
                  className="text-sky-600 hover:scale-110 transition"
                >
                  <Edit size={18} />
                </button>

                <button
                  onClick={() => handleDelete(faq._id)}
                  className="text-red-600 hover:scale-110 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminFAQAdd;