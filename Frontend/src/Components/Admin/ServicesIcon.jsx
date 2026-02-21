 import React, { useState, useEffect } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

function ServicesIcon() {
  const [services, setServices] = useState([]);
  const API = "http://localhost:3000/api/services";

  /* ================= FETCH SERVICES ================= */
  const fetchServices = async () => {
    try {
      const res = await axios.get(API);
      setServices(res.data);
    } catch (error) {
      toast.error("Failed to load services");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  /* ================= ADD NEW EMPTY CARD ================= */
  const addService = () => {
    setServices([
      ...services,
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
        setServices(services.filter((s) => s._id !== id));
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
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage Services
          </h2>

          <button
            onClick={addService}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service._id}
              className="border rounded-2xl p-5 bg-gray-50 shadow-sm flex flex-col justify-between"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-md">
                  Service {index + 1}
                </h3>

                <button
                  onClick={() =>
                    deleteService(service._id, service.new)
                  }
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) =>
                    handleChange(
                      service._id,
                      "title",
                      e.target.value
                    )
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter service title"
                />
              </div>

              {/* Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">
                  Upload Icon
                </label>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-blue-500 transition">
                  <Upload className="w-5 h-5 text-gray-500 mb-1" />
                  <span className="text-xs text-gray-600">
                    Click to upload
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleIconUpload(
                        service._id,
                        e.target.files[0]
                      )
                    }
                    className="hidden"
                  />
                </label>

                {(service.iconPreview || service.icon) && (
                  <div className="mt-3 flex justify-center">
                    <img
                      src={
                        service.iconPreview || service.icon
                      }
                      alt="preview"
                      className="h-16 w-16 object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* Save */}
              <button
                onClick={() => saveService(service)}
                className="mt-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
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
