 import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save, Loader2 } from "lucide-react";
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
      ...services,
      {
        _id: null,
        title: "",
        description1: "",
        description2: "",
        image: "",
        imageFile: null,
      },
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
    const updated = [...services];
    updated[index].imageFile = file;
    updated[index].image = URL.createObjectURL(file);
    setServices(updated);
  };

  // Save (Create/Update)
  const saveService = async (service) => {
    try {
      setActionLoading(true);

      if (!service.title || !service.description1 || !service.description2) {
        toast.error("All fields are required");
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
        toast.success("Service Updated");
      } else {
        await axios.post(
          `${API}/api/services/create`,
          formData
        );
        toast.success("Service Created");
      }

      fetchServices();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete
  const deleteService = async (id) => {
    try {
      setActionLoading(true);
      await axios.delete(`${API}/api/services/delete/${id}`);
      toast.success("Service Deleted");
      fetchServices();
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 md:p-8">

      {/* Page Loader */}
      {pageLoading && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-50">
          <Loader2 className="animate-spin w-10 h-10 text-blue-600" />
        </div>
      )}

      <div className="max-w-7xl mx-auto bg-white rounded-2xl md:rounded-3xl shadow-xl p-4 sm:p-6 md:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Manage Services
          </h2>

          <button
            onClick={addService}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow transition w-full sm:w-auto justify-center"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>

        {/* Services List */}
        <div className="space-y-8 md:space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 bg-gray-50 shadow-sm hover:shadow-md transition"
            >
              {/* Top Section */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-700">
                  Service {index + 1}
                </h3>

                {service._id && (
                  <button
                    onClick={() => deleteService(service._id)}
                    disabled={actionLoading}
                    className="flex items-center gap-1 text-red-500 hover:text-red-700 text-sm"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                )}
              </div>

              {/* Responsive Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* LEFT */}
                <div className="space-y-4">
                  <input
                    type="text"
                    value={service.title}
                    onChange={(e) =>
                      handleChange(index, "title", e.target.value)
                    }
                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm sm:text-base"
                    placeholder="Service Title"
                  />

                  <textarea
                    rows="4"
                    value={service.description1}
                    onChange={(e) =>
                      handleChange(index, "description1", e.target.value)
                    }
                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm sm:text-base"
                    placeholder="Description 1"
                  />

                  <textarea
                    rows="4"
                    value={service.description2}
                    onChange={(e) =>
                      handleChange(index, "description2", e.target.value)
                    }
                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none text-sm sm:text-base"
                    placeholder="Description 2"
                  />

                  <button
                    onClick={() => saveService(service)}
                    disabled={actionLoading}
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition w-full sm:w-auto"
                  >
                    {actionLoading ? (
                      <Loader2 className="animate-spin w-4 h-4" />
                    ) : (
                      <Save size={16} />
                    )}
                    {service._id ? "Update Service" : "Save Service"}
                  </button>
                </div>

                {/* RIGHT */}
                <div>
                  <label className="block mb-3 font-medium text-sm sm:text-base">
                    Upload Image
                  </label>

                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6 sm:p-8 cursor-pointer hover:border-blue-500 transition text-center">
                    <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500 mb-2" />
                    <span className="text-gray-600 text-xs sm:text-sm">
                      Click to upload image
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(index, e.target.files[0])
                      }
                      className="hidden"
                    />
                  </label>

                  {service.image && (
                    <div className="mt-6 border rounded-2xl p-3 bg-white flex justify-center shadow-sm">
                      <img
                        src={service.image}
                        alt="Preview"
                        className="max-h-48 sm:max-h-60 object-contain rounded-xl"
                      />
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminServices;