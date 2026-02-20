 import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function TestimonialsIcons() {
  const [stats, setStats] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  // Fetch all stats
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/stats");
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
          "http://localhost:3000/api/stats",
          formData
        );
        toast.success("Stat created successfully");
      } else {
        await axios.put(
          `http://localhost:3000/api/stats/${stat._id}`,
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
        `http://localhost:3000/api/stats/${id}`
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
    <div className="w-full min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        <div className="flex justify-between mb-8">
          <h2 className="text-2xl font-bold">
            Manage Statistics
          </h2>

          <button
            onClick={addStat}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            <Plus size={18} />
            Add Stat
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat._id}
              className="border rounded-xl p-6 bg-gray-50"
            >
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold">Stat</h3>

                {!stat.newStat && (
                  <button
                    onClick={() => deleteStat(stat._id)}
                    className="text-red-500"
                  >
                    {loadingId === stat._id ? "..." : <Trash2 size={16} />}
                  </button>
                )}
              </div>

              <input
                type="text"
                value={stat.title}
                onChange={(e) =>
                  handleChange(stat._id, "title", e.target.value)
                }
                placeholder="Title"
                className="w-full border rounded p-2 mb-3"
              />

              <textarea
                value={stat.desc}
                onChange={(e) =>
                  handleChange(stat._id, "desc", e.target.value)
                }
                placeholder="Description"
                className="w-full border rounded p-2 mb-3"
              />

              <label className="flex flex-col items-center border-dashed border-2 p-4 rounded cursor-pointer mb-3">
                <Upload size={18} />
                <span className="text-xs">Upload Image</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImageUpload(stat._id, e.target.files[0])
                  }
                />
              </label>

              {stat.image && (
                <img
                  src={stat.image}
                  alt="preview"
                  className="h-14 mx-auto mb-3"
                />
              )}

              <button
                onClick={() => handleSave(stat)}
                className="w-full bg-green-600 text-white py-2 rounded"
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
