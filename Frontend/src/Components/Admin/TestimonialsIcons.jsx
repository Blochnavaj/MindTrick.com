import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save, Loader2, BarChart3, ImageIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function TestimonialsIcons() {
  const [stats, setStats] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  // Fetch all stats
  const fetchStats = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/stats`);
      setStats(res.data);
    } catch (error) {
      toast.error("Failed to fetch stats data");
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
      {
        _id: Date.now(),
        title: "",
        desc: "",
        image: "",
        newStat: true,
      },
      ...stats,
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
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please provide a valid image file");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setStats(
      stats.map((stat) =>
        stat._id === id
          ? { ...stat, image: imageUrl, file }
          : stat
      )
    );
  };

  // Save (Create or Update)
  const handleSave = async (stat) => {
    if (!stat.title || !stat.desc) {
      toast.error("Title and description are required");
      return;
    }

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
        toast.success("Statistic published ✨");
      } else {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/stats/${stat._id}`,
          formData
        );
        toast.success("Statistic updated ✅");
      }

      fetchStats();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoadingId(null);
    }
  };

  // Delete
  const deleteStat = async (id, isNew) => {
    if (isNew) {
      setStats(stats.filter((s) => s._id !== id));
      return;
    }

    try {
      setLoadingId(id);
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/stats/${id}`
      );
      toast.success("Deleted successfully 🗑️");
      fetchStats();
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
        <div className="absolute top-0 right-0 w-52 h-52 bg-violet-50/70 rounded-bl-full -z-10"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <BarChart3 className="text-violet-500" size={28} />
              Key Platform Statistics
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg">
              Manage the trust-building metrics and statistics displayed across your public pages.
            </p>
          </div>

          <button
            onClick={addStat}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/10 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-sm active:scale-95 w-full sm:w-auto"
          >
            <Plus size={18} />
            Create Statistic
          </button>
        </div>

        {/* Content Area */}
        {pageLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="animate-spin w-10 h-10 text-violet-500 mb-4" />
            <p className="font-medium text-slate-500">Retrieving stats configuration...</p>
          </div>
        ) : stats.length === 0 ? (
          <div className="py-16 text-center text-slate-500 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
            <BarChart3 size={48} className="mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No statistics defined</h3>
            <p>Click "Create Statistic" to start showcasing your platform's success.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">

            {stats.map((stat, index) => (
              <div
                key={stat._id}
                className={`group border rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative overflow-hidden ${stat.newStat ? 'border-violet-300 ring-2 ring-violet-50' : 'border-slate-200 hover:border-violet-300'
                  }`}
              >

                {/* Active top border ribbon */}
                <div className={`absolute top-0 left-0 right-0 h-1 hidden sm:block ${stat.newStat ? 'bg-violet-400' : 'bg-slate-200 group-hover:bg-violet-400'
                  } transition-colors`}></div>

                {/* Card Header */}
                <div className="flex items-center justify-between mb-5 pt-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-1 rounded">
                    {stat.newStat ? "New Entry" : "Metric Counter"}
                  </span>

                  <button
                    onClick={() => deleteStat(stat._id, stat.newStat)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors focus:ring-2 focus:ring-red-200"
                    title="Delete Metric"
                  >
                    {loadingId === stat._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                  </button>
                </div>

                {/* Title */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-slate-600 mb-1 ml-1">Metric Title</label>
                  <input
                    type="text"
                    value={stat.title}
                    onChange={(e) => handleChange(stat._id, "title", e.target.value)}
                    placeholder="e.g. 100K+ Sessions"
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:bg-white bg-slate-50 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 font-bold text-slate-800 transition-all outline-none"
                  />
                </div>

                {/* Description */}
                <div className="mb-5 flex-1">
                  <label className="block text-xs font-semibold text-slate-600 mb-1 ml-1">Subtitle</label>
                  <textarea
                    value={stat.desc}
                    onChange={(e) => handleChange(stat._id, "desc", e.target.value)}
                    placeholder="Brief explanation..."
                    rows="2"
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:bg-white bg-slate-50 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 text-slate-600 transition-all outline-none resize-none"
                  />
                </div>

                {/* Image Uploader */}
                <div className="mb-5 bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col items-center justify-center relative group/upload hover:border-violet-300 hover:bg-violet-50/20 transition-all cursor-pointer min-h-[100px]">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(stat._id, e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />

                  {(stat.image || stat.file) ? (
                    <div className="flex flex-col items-center">
                      {/* Checkerboard backend for transparency */}
                      <div className="absolute inset-0 opacity-[0.03] bg-[length:12px_12px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,6px_6px] rounded-xl pointer-events-none"></div>
                      <img
                        src={stat.image}
                        alt="preview"
                        className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded drop-shadow-sm group-hover/upload:scale-105 transition-transform"
                      />
                      <span className="text-[10px] font-medium text-slate-400 mt-2 bg-white px-2 py-0.5 rounded shadow-sm opacity-0 group-hover/upload:opacity-100 transition-opacity absolute bottom-2">Change Asset</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-2">
                      <Upload className="w-5 h-5 text-slate-400 mb-1.5 group-hover/upload:text-violet-500 transition-colors" />
                      <span className="text-xs font-medium text-slate-600">
                        Upload SVG/PNG
                      </span>
                    </div>
                  )}
                </div>

                {/* Save Action */}
                <button
                  onClick={() => handleSave(stat)}
                  disabled={loadingId === stat._id || !stat.title || !stat.desc}
                  className={`w-full py-2.5 rounded-xl font-medium transition-all text-sm flex items-center justify-center gap-2 ${(!stat.title || !stat.desc)
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : loadingId === stat._id
                        ? "bg-violet-500 text-white cursor-wait opacity-80"
                        : "bg-violet-600 hover:bg-violet-700 text-white active:scale-[0.98] shadow-sm hover:shadow"
                    }`}
                >
                  {loadingId === stat._id ? (
                    <><Loader2 size={16} className="animate-spin" /> Saving...</>
                  ) : (
                    <><Save size={16} /> Publish Stat</>
                  )}
                </button>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TestimonialsIcons;
