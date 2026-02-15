import React, { useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";

function TestimonialsIcons() {
  const [stats, setStats] = useState([
    {
      id: 1,
      img: "",
      title: "5 Minutes",
      desc: "Average session waiting time",
    },
  ]);

  // Add new stat
  const addStat = () => {
    const newStat = {
      id: Date.now(),
      img: "",
      title: "",
      desc: "",
    };
    setStats([...stats, newStat]);
  };

  // Update stat
  const handleChange = (id, field, value) => {
    const updated = stats.map((stat) =>
      stat.id === id ? { ...stat, [field]: value } : stat
    );
    setStats(updated);
  };

  // Upload image preview
  const handleImageUpload = (id, file) => {
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      handleChange(id, "img", imageUrl);
    }
  };

  // Delete stat
  const deleteStat = (id) => {
    setStats(stats.filter((stat) => stat.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage Statistics / Testimonials
          </h2>

          <button
            onClick={addStat}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Plus size={18} />
            Add Stat
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="border rounded-2xl p-6 bg-gray-50 shadow-sm flex flex-col justify-between"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-md">
                  Stat {index + 1}
                </h3>

                <button
                  onClick={() => deleteStat(stat.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Title Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Title (Number / Text)
                </label>
                <input
                  type="text"
                  value={stat.title}
                  onChange={(e) =>
                    handleChange(stat.id, "title", e.target.value)
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Example: 500+"
                />
              </div>

              {/* Description Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  rows="2"
                  value={stat.desc}
                  onChange={(e) =>
                    handleChange(stat.id, "desc", e.target.value)
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter description"
                />
              </div>

              {/* Image Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  Upload Icon / Image
                </label>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-5 cursor-pointer hover:border-blue-500 transition">
                  <Upload className="w-5 h-5 text-gray-500 mb-1" />
                  <span className="text-xs text-gray-600">
                    Click to upload
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageUpload(stat.id, e.target.files[0])
                    }
                    className="hidden"
                  />
                </label>

                {/* Preview */}
                {stat.img && (
                  <div className="mt-3 flex justify-center">
                    <img
                      src={stat.img}
                      alt="Preview"
                      className="h-14 w-14 object-contain rounded-lg"
                    />
                  </div>
                )}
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

export default TestimonialsIcons;
