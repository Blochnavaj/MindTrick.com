import React, { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";

function FeedbackSection() {
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: "Anjali Sharma",
      text: "The sessions helped me understand myself better.",
    },
  ]);

  // Add new testimonial
  const addTestimonial = () => {
    const newItem = {
      id: Date.now(),
      name: "",
      text: "",
    };
    setTestimonials([...testimonials, newItem]);
  };

  // Update testimonial
  const handleChange = (id, field, value) => {
    const updated = testimonials.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setTestimonials(updated);
  };

  // Delete testimonial
  const deleteTestimonial = (id) => {
    setTestimonials(testimonials.filter((item) => item.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage Client Feedback
          </h2>

          <button
            onClick={addTestimonial}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Plus size={18} />
            Add Feedback
          </button>
        </div>

        {/* Feedback Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className="border rounded-2xl p-6 bg-gray-50 shadow-sm flex flex-col justify-between"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-md">
                  Feedback {index + 1}
                </h3>

                <button
                  onClick={() => deleteTestimonial(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Name Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Client Name
                </label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) =>
                    handleChange(item.id, "name", e.target.value)
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter client name"
                />
              </div>

              {/* Feedback Text */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Feedback Message
                </label>
                <textarea
                  rows="4"
                  value={item.text}
                  onChange={(e) =>
                    handleChange(item.id, "text", e.target.value)
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter feedback text"
                />
              </div>

              {/* Live Preview */}
              <div className="bg-white border rounded-xl p-4 mb-4">
                <p className="text-gray-700 text-sm italic">
                  "{item.text || "Feedback preview will appear here..."}"
                </p>
                <p className="text-right mt-2 font-semibold text-gray-900 text-sm">
                  - {item.name || "Client Name"}
                </p>
              </div>

              {/* Save Button */}
              <button className="mt-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                <Save size={16} />
                Save
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default FeedbackSection;
