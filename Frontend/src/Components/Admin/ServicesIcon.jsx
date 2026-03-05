import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function ServicesIcon() {
  const [services, setServices] = useState([]);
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
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  /* ================= ADD NEW EMPTY CARD ================= */
  const addService = () => {
    setServices([
      ...(Array.isArray(services) ? services : []),
      { _id: Date.now(), title: "", icon: "", new: true },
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
    handleChange(id, "file", file);
    handleChange(id, "iconPreview", URL.createObjectURL(file));
  };

  /* ================= SAVE SERVICE ================= */
  const saveService = async (service) => {
    try {
      const formData = new FormData();
      formData.append("title", service.title);
      if (service.file) formData.append("icon", service.file);

      if (service.new) {
        await axios.post(API, formData);
        toast.success("Service added successfully");
      } else {
        await axios.put(`${API}/${service._id}`, formData);
        toast.success("Service updated successfully");
      }

      fetchServices();
    } catch (error) {
      toast.error("Error saving service");
    }
  };

  /* ================= DELETE ================= */
  const deleteService = async (id, isNew) => {
    try {
      if (isNew) {
        setServices((Array.isArray(services) ? services : []).filter((s) => s._id !== id));
        return;
      }

      await axios.delete(`${API}/${id}`);
      toast.success("Service deleted");
      fetchServices();
    } catch (error) {
      toast.error("Error deleting service");
    }
  };

  return (
    <div className="w-full">

      <div className="max-w-7xl mx-auto bg-white rounded-xl lg:rounded-2xl shadow-sm lg:shadow-md p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            Manage Services
          </h2>

          <button
            onClick={addService}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition w-full sm:w-auto text-sm sm:text-base"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">

          {(Array.isArray(services) ? services : []).map((service, index) => (
            <div
              key={service._id}
              className="border rounded-xl lg:rounded-2xl p-4 sm:p-5 bg-gray-50 shadow-sm flex flex-col transition hover:shadow-md"
            >

              {/* Top Section */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm sm:text-base">
                  Service {index + 1}
                </h3>

                <button
                  onClick={() => deleteService(service._id, service.new)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Title Input */}
              <div className="mb-4">
                <label className="block text-xs sm:text-sm font-medium mb-1">
                  Service Title
                </label>

                <input
                  type="text"
                  value={service.title}
                  onChange={(e) =>
                    handleChange(service._id, "title", e.target.value)
                  }
                  className="w-full border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  placeholder="Enter service title"
                />
              </div>

              {/* Upload Section */}
              <div className="mb-4">
                <label className="block text-xs sm:text-sm font-medium mb-2">
                  Upload Icon
                </label>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-5 cursor-pointer hover:border-sky-500 transition text-center">
                  <Upload className="w-5 h-5 text-gray-500 mb-1" />
                  <span className="text-xs text-gray-600">
                    Click to upload
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleIconUpload(service._id, e.target.files[0])
                    }
                    className="hidden"
                  />
                </label>

                {(service.iconPreview || service.icon) && (
                  <div className="mt-3 flex justify-center">
                    <img
                      src={service.iconPreview || service.icon}
                      alt="preview"
                      className="h-14 w-14 sm:h-16 sm:w-16 object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* Save Button */}
              <button
                onClick={() => saveService(service)}
                className="mt-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition w-full text-sm sm:text-base"
              >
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

export default ServicesIcon;
