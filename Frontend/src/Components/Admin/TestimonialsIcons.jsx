import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function TestimonialsIcons() {
  const [stats, setStats] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  // Fetch all stats"http://localhost:3000/api/stats"
  const fetchStats = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/stats`);
      setStats(res.data);
    } catch (error) {
      toast.error("Failed to fetch stats");
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Add empty stat UI
  const addStat = () => {
    setStats([
      ...stats,
      {
        _id: Date.now(),
        title: "",
        desc: "",
        image: "",
        newStat: true,
      },
    ]);
  };

  // Handle change
  const handleChange = (id, field, value) => {
    setStats(
      stats.map((stat) =>
        stat._id === id ? { ...stat, [field]: value } : stat
      )
    );
  };

  // Handle image upload preview
  const handleImageUpload = (id, file) => {
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setStats(
        stats.map((stat) =>
          stat._id === id
            ? { ...stat, image: imageUrl, file }
            : stat
        )
      );
    }
  };

  // Save (Create or Update)
  const handleSave = async (stat) => {
    try {
      setLoadingId(stat._id);

      const formData = new FormData();
      formData.append("title", stat.title);
      formData.append("desc", stat.desc);

      if (stat.file) {
        formData.append("image", stat.file);
      }

      if (stat.newStat) {
        await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/stats`,
          formData
        );
        toast.success("Stat created successfully");
      } else {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/stats/${stat._id}`,
          formData
        );
        toast.success("Stat updated successfully");
      }

      fetchStats();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoadingId(null);
    }
  };

  // Delete
  const deleteStat = async (id) => {
    try {
      setLoadingId(id);
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/stats/${id}`
      );
      toast.success("Deleted successfully");
      fetchStats();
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
            Manage Statistics
          </h2>

          <button
            onClick={addStat}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition w-full sm:w-auto text-sm sm:text-base"
          >
            <Plus size={18} />
            Add Stat
          </button>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">

          {stats.map((stat, index) => (
            <div
              key={stat._id}
              className="border rounded-xl lg:rounded-2xl p-4 sm:p-5 bg-gray-50 shadow-sm flex flex-col transition hover:shadow-md"
            >

              {/* Top Section */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm sm:text-base">
                  Stat {index + 1}
                </h3>

                {!stat.newStat && (
                  <button
                    onClick={() => deleteStat(stat._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    {loadingId === stat._id ? "..." : <Trash2 size={16} />}
                  </button>
                )}
              </div>

              {/* Title */}
              <input
                type="text"
                value={stat.title}
                onChange={(e) =>
                  handleChange(stat._id, "title", e.target.value)
                }
                placeholder="Title"
                className="w-full border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 outline-none mb-3"
              />

              {/* Description */}
              <textarea
                value={stat.desc}
                onChange={(e) =>
                  handleChange(stat._id, "desc", e.target.value)
                }
                placeholder="Description"
                rows="3"
                className="w-full border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 outline-none mb-3"
              />

              {/* Upload Section */}
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-5 cursor-pointer hover:border-sky-500 transition text-center mb-3">
                <Upload size={18} />
                <span className="text-xs mt-1 text-gray-600">
                  Upload Image
                </span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImageUpload(stat._id, e.target.files[0])
                  }
                />
              </label>

              {stat.image && (
                <div className="flex justify-center mb-3">
                  <img
                    src={stat.image}
                    alt="preview"
                    className="h-14 sm:h-16 object-contain rounded"
                  />
                </div>
              )}

              {/* Save Button */}
              <button
                onClick={() => handleSave(stat)}
                className="mt-auto w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition text-sm sm:text-base"
              >
                {loadingId === stat._id ? "Saving..." : "Save"}
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestimonialsIcons;
