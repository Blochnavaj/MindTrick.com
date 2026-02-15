import React, { useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";

function AdminServices() {
  const [services, setServices] = useState([
    {
      id: 1,
      title: "Individual Counseling",
      image: "",
      description1: "",
      description2: "",
    },
  ]);

  // Add Service
  const addService = () => {
    const newService = {
      id: Date.now(),
      title: "",
      image: "",
      description1: "",
      description2: "",
    };
    setServices([...services, newService]);
  };

  // Update Service
  const handleChange = (id, field, value) => {
    const updated = services.map((service) =>
      service.id === id ? { ...service, [field]: value } : service
    );
    setServices(updated);
  };

  // Upload Image
  const handleImageUpload = (id, file) => {
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      handleChange(id, "image", imageUrl);
    }
  };

  // Delete Service
  const deleteService = (id) => {
    setServices(services.filter((service) => service.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage Detailed Services
          </h2>

          <button
            onClick={addService}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Plus size={18} />
            Add Service
          </button>
        </div>

        {/* Services List */}
        <div className="space-y-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="border rounded-2xl p-6 md:p-8 bg-gray-50 shadow-sm"
            >
              {/* Top Section */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">
                  Service {index + 1}
                </h3>

                <button
                  onClick={() => deleteService(service.id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>

              {/* Layout */}
              <div className="grid md:grid-cols-2 gap-8">

                {/* LEFT SIDE - TEXT */}
                <div className="space-y-5">

                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Service Title
                    </label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) =>
                        handleChange(service.id, "title", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter service title"
                    />
                  </div>

                  {/* Description 1 */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Description 1
                    </label>
                    <textarea
                      rows="4"
                      value={service.description1}
                      onChange={(e) =>
                        handleChange(service.id, "description1", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter first description"
                    />
                  </div>

                  {/* Description 2 */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Description 2
                    </label>
                    <textarea
                      rows="4"
                      value={service.description2}
                      onChange={(e) =>
                        handleChange(service.id, "description2", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter second description"
                    />
                  </div>

                  <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                    <Save size={16} />
                    Save Service
                  </button>

                </div>

                {/* RIGHT SIDE - IMAGE */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Upload Service Image
                  </label>

                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 transition">
                    <Upload className="w-8 h-8 text-gray-500 mb-2" />
                    <span className="text-gray-600 text-sm">
                      Click to upload image
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(service.id, e.target.files[0])
                      }
                      className="hidden"
                    />
                  </label>

                  {/* Preview */}
                  {service.image && (
                    <div className="mt-6 border rounded-xl p-4 bg-white flex justify-center">
                      <img
                        src={service.image}
                        alt="Preview"
                        className="max-h-64 object-contain rounded-lg"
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
