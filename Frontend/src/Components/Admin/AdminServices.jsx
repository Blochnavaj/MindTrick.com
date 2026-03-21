import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save, Loader2, Sparkles, Image as ImageIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function AdminServices() {
  const [services, setServices] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const API = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchServices();
  }, []);

  // Fetch Services
  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API}/api/services/all`);
      setServices(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch services");
    } finally {
      setPageLoading(false);
    }
  };

  // Add empty service
  const addService = () => {
    setServices([
      {
        _id: null,
        title: "",
        description1: "",
        description2: "",
        image: "",
        imageFile: null,
        newItem: true,
      },
      ...services,
    ]);
  };

  // Handle text change
  const handleChange = (index, field, value) => {
    const updated = [...services];
    updated[index][field] = value;
    setServices(updated);
  };

  // Handle image upload
  const handleImageUpload = (index, file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please upload a valid image file");
      return;
    }

    const updated = [...services];
    updated[index].imageFile = file;
    updated[index].image = URL.createObjectURL(file);
    setServices(updated);
  };

  // Save (Create/Update)
  const saveService = async (service, index) => {
    try {
      setActionLoading(index);

      if (!service.title || !service.description1 || !service.description2) {
        toast.error("All text fields are required");
        setActionLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("title", service.title);
      formData.append("description1", service.description1);
      formData.append("description2", service.description2);

      if (service.imageFile) {
        formData.append("image", service.imageFile);
      }

      if (service._id) {
        await axios.put(
          `${API}/api/services/update/${service._id}`,
          formData
        );
        toast.success("Service Updated Successfully ✨");
      } else {
        await axios.post(
          `${API}/api/services/create`,
          formData
        );
        toast.success("Service Created Successfully 🎉");
      }

      fetchServices();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete
  const deleteService = async (id, index) => {
    if (!id) {
      const updated = [...services];
      updated.splice(index, 1);
      setServices(updated);
      return;
    }

    try {
      setActionLoading(index);
      await axios.delete(`${API}/api/services/delete/${id}`);
      toast.success("Service Deleted 🗑️");
      fetchServices();
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 lg:p-10 relative overflow-hidden">

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-bl-full -z-10"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <Sparkles className="text-emerald-500" size={28} />
              Platform Services
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg">
              Define and detail the therapeutic and psychological services offered by MindTrick.
            </p>
          </div>

          <button
            onClick={addService}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/10 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-sm active:scale-95 w-full sm:w-auto"
          >
            <Plus size={18} />
            Create Service
          </button>
        </div>

        {/* Content Area */}
        {pageLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="animate-spin w-10 h-10 text-emerald-500 mb-4" />
            <p className="font-medium text-slate-500">Loading your services catalogue...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="py-16 text-center text-slate-500 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
            <Sparkles size={48} className="mx-auto mb-4 text-emerald-200" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No services defined</h3>
            <p>Click "Create Service" to start building out your offering.</p>
          </div>
        ) : (
          <div className="space-y-8 md:space-y-12 relative z-10">
            {services.map((service, index) => (
              <div
                key={service._id || index}
                className="group border border-slate-200 rounded-3xl p-6 md:p-10 bg-white shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300 relative overflow-hidden"
              >

                {/* Active ribbon */}
                <div className={`absolute left-0 top-0 bottom-0 w-2 transition-colors ${service.newItem ? "bg-emerald-300" : "bg-emerald-50 group-hover:bg-emerald-500"
                  }`}></div>

                {/* Top Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-lg border border-emerald-100 shadow-sm">
                      {services.length - index}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
                        {service.newItem ? "New Service Profile" : "Service Configuration"}
                      </h3>
                      {service.newItem && <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">Unsaved</span>}
                    </div>
                  </div>

                  <button
                    onClick={() => deleteService(service._id, index)}
                    disabled={actionLoading === index}
                    className="flex items-center gap-2 text-slate-400 hover:text-red-600 font-semibold px-4 py-2 hover:bg-red-50 rounded-xl transition-all text-sm focus:ring-2 focus:ring-red-200"
                  >
                    {actionLoading === index ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                    Delete Profile
                  </button>
                </div>

                {/* Responsive Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                  {/* LEFT (Form) */}
                  <div className="lg:col-span-7 space-y-6">

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Service Title</label>
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => handleChange(index, "title", e.target.value)}
                        className="w-full border border-slate-200 rounded-xl px-5 py-3.5 focus:bg-white bg-slate-50 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-semibold text-slate-800 text-base sm:text-lg transition-all outline-none"
                        placeholder="e.g. Cognitive Behavioral Therapy"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2 flex justify-between">
                        <span>Primary Summary (Paragraph 1)</span>
                      </label>
                      <textarea
                        rows="3"
                        value={service.description1}
                        onChange={(e) => handleChange(index, "description1", e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-4 focus:bg-white bg-slate-50 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-700 transition-all outline-none resize-y"
                        placeholder="Provide the core overview of this service..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2 flex justify-between">
                        <span>Secondary Details (Paragraph 2)</span>
                      </label>
                      <textarea
                        rows="4"
                        value={service.description2}
                        onChange={(e) => handleChange(index, "description2", e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-4 focus:bg-white bg-slate-50 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-700 transition-all outline-none resize-y"
                        placeholder="Expand on benefits, methodologies, or conditions treated..."
                      />
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => saveService(service, index)}
                        disabled={actionLoading === index || !service.title || !service.description1 || !service.description2}
                        className={`flex items-center justify-center gap-2 font-medium px-8 py-3.5 rounded-xl transition-all shadow-sm w-full sm:w-auto text-base ${(!service.title || !service.description1 || !service.description2)
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-md active:scale-95"
                          }`}
                      >
                        {actionLoading === index ? (
                          <><Loader2 className="animate-spin w-5 h-5" /> Processing...</>
                        ) : (
                          <><Save size={18} /> {service._id ? "Update Profile" : "Publish Service"}</>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* RIGHT (Image) */}
                  <div className="lg:col-span-5 flex flex-col">
                    <label className="block text-sm font-bold text-slate-700 mb-3 text-center sm:text-left">
                      Service Cover Art
                    </label>

                    <div className="flex-1 flex flex-col border-2 border-dashed border-slate-200 hover:border-emerald-400 bg-slate-50 hover:bg-emerald-50/40 rounded-2xl overflow-hidden transition-colors relative min-h-[300px]">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(index, e.target.files[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        title="Click to upload"
                      />

                      {service.image ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 w-full group/img">
                          <span className="absolute top-3 right-3 bg-emerald-700/80 backdrop-blur-sm text-white font-medium text-xs px-2.5 py-1.5 rounded-lg shadow-sm z-30 pointer-events-none transition-opacity">
                            Update Art
                          </span>
                          {/* Checkerboard backend for transparency */}
                          <div className="absolute inset-0 opacity-[0.03] bg-[length:24px_24px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,12px_12px] -z-10"></div>
                          <img
                            src={service.image}
                            alt="Preview"
                            className="max-h-60 sm:max-h-[350px] object-contain rounded-lg drop-shadow-xl z-10 transition-transform duration-500 group-hover/img:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 z-10">
                          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 text-slate-300 group-hover:text-emerald-500 group-hover:scale-110 group-hover:rotate-3 transition-all">
                            <ImageIcon className="w-8 h-8" />
                          </div>
                          <h4 className="text-base font-bold text-slate-700 mb-1">Upload Imagery</h4>
                          <p className="text-sm text-slate-400 w-3/4 mx-auto leading-relaxed">
                            Drop high-quality visuals here or click to browse. Max size 5MB.
                          </p>
                        </div>
                      )}
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminServices;