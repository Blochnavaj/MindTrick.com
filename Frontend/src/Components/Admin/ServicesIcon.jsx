import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload, Save, Loader2, LayoutGrid, ImageIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function ServicesIcon() {
  const [services, setServices] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);
  const API = `${import.meta.env.VITE_API_BASE_URL}/api/services`;

  /* =================FETCH SERVICES ================= */
  const fetchServices = async () => {
    try {
      const res = await axios.get(API);
      if (Array.isArray(res.data)) {
        setServices(res.data);
      } else if (res.data && Array.isArray(res.data.data)) {
        setServices(res.data.data);
      } else {
        setServices([]);
      }
    } catch (error) {
      toast.error("Failed to load services");
      setServices([]);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  /* ================= ADD NEW EMPTY CARD ================= */
  const addService = () => {
    setServices([
      { _id: Date.now(), title: "", icon: "", new: true },
      ...(Array.isArray(services) ? services : []),
    ]);
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (id, field, value) => {
    setServices((prev) =>
      prev.map((service) =>
        service._id === id ? { ...service, [field]: value } : service
      )
    );
  };

  /* ================= HANDLE FILE ================= */
  const handleIconUpload = (id, file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please upload a valid image file");
      return;
    }

    handleChange(id, "file", file);
    handleChange(id, "iconPreview", URL.createObjectURL(file));
  };

  /* ================= SAVE SERVICE ================= */
  const saveService = async (service) => {
    if (!service.title) {
      toast.error("Service Title is required");
      return;
    }

    try {
      setLoadingId(service._id);
      const formData = new FormData();
      formData.append("title", service.title);
      if (service.file) formData.append("icon", service.file);

      if (service.new) {
        await axios.post(API, formData);
        toast.success("Service added successfully ✨");
      } else {
        await axios.put(`${API}/${service._id}`, formData);
        toast.success("Service updated successfully ✅");
      }

      fetchServices();
    } catch (error) {
      toast.error("Error saving service");
    } finally {
      setLoadingId(null);
    }
  };

  /* ================= DELETE ================= */
  const deleteService = async (id, isNew) => {
    try {
      if (isNew) {
        setServices((Array.isArray(services) ? services : []).filter((s) => s._id !== id));
        return;
      }

      setLoadingId(id);
      await axios.delete(`${API}/${id}`);
      toast.success("Service deleted 🗑️");
      fetchServices();
    } catch (error) {
      toast.error("Error deleting service");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="w-full">

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 lg:p-10 relative overflow-hidden">

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50/60 rounded-bl-full -z-10"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <LayoutGrid className="text-blue-500" size={28} />
              Quick Service Icons
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg">
              Manage the small icon grid that links directly to primary mental health services.
            </p>
          </div>

          <button
            onClick={addService}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/10 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-sm active:scale-95 w-full sm:w-auto"
          >
            <Plus size={18} />
            Add Icon
          </button>
        </div>

        {/* Content Area */}
        {pageLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="animate-spin w-10 h-10 text-blue-500 mb-4" />
            <p className="font-medium text-slate-500">Loading service icons...</p>
          </div>
        ) : (!Array.isArray(services) || services.length === 0) ? (
          <div className="py-16 text-center text-slate-500 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
            <LayoutGrid size={48} className="mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No icons found</h3>
            <p>Click "Add Icon" to start building your quick-links grid.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
            {services.map((service, index) => (
              <div
                key={service._id}
                className={`group border rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative overflow-hidden ${service.new ? 'border-blue-300 ring-2 ring-blue-50' : 'border-slate-200 hover:border-blue-200'
                  }`}
              >

                {/* Active top border ribbon */}
                <div className={`absolute top-0 left-0 right-0 h-1 hidden sm:block ${service.new ? 'bg-blue-400' : 'bg-slate-200 group-hover:bg-blue-400'
                  } transition-colors`}></div>

                {/* Top Section */}
                <div className="flex items-center justify-between mb-4 pt-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-1 rounded">
                    {service.new ? "New Entry" : `Icon Grid Item`}
                  </span>

                  <button
                    onClick={() => deleteService(service._id, service.new)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors focus:ring-2 focus:ring-red-200"
                    title="Delete Icon"
                  >
                    {loadingId === service._id ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                  </button>
                </div>

                {/* Title Input */}
                <div className="mb-5 flex-1">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 ml-1">
                    Display Title
                  </label>
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) => handleChange(service._id, "title", e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:bg-white bg-slate-50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-800 transition-all outline-none"
                    placeholder="e.g. Chat Therapy"
                  />
                </div>

                {/* Upload Section */}
                <div className="mb-5 bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col items-center justify-center relative group/upload hover:border-blue-300 hover:bg-blue-50/20 transition-all cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleIconUpload(service._id, e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />

                  {(service.iconPreview || service.icon) ? (
                    <div className="flex flex-col items-center">
                      {/* Checkerboard backdrop */}
                      <div className="absolute inset-0 opacity-[0.03] bg-[length:12px_12px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,6px_6px] rounded-xl pointer-events-none"></div>
                      <img
                        src={service.iconPreview || service.icon}
                        alt="preview"
                        className="h-16 w-16 object-contain drop-shadow-sm group-hover/upload:scale-105 transition-transform"
                      />
                      <span className="text-[10px] font-medium text-slate-400 mt-2 bg-white px-2 py-0.5 rounded shadow-sm opacity-0 group-hover/upload:opacity-100 transition-opacity absolute bottom-2">Change Icon</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-2">
                      <Upload className="w-6 h-6 text-slate-400 mb-2 group-hover/upload:text-blue-500 transition-colors" />
                      <span className="text-xs font-medium text-slate-600">
                        Upload Asset
                      </span>
                    </div>
                  )}
                </div>

                {/* Save Button */}
                <button
                  onClick={() => saveService(service)}
                  disabled={loadingId === service._id || !service.title}
                  className={`w-full py-2.5 rounded-xl font-medium transition-all text-sm flex items-center justify-center gap-2 ${!service.title
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : loadingId === service._id
                        ? "bg-blue-500 text-white cursor-wait opacity-80"
                        : "bg-blue-600 hover:bg-blue-700 text-white active:scale-[0.98] shadow-sm hover:shadow"
                    }`}
                >
                  {loadingId === service._id ? (
                    <><Loader2 size={16} className="animate-spin" /> Saving...</>
                  ) : (
                    <><Save size={16} /> Save Changes</>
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

export default ServicesIcon;
