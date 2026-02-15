import React, { useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";

function ServicesIcon() {
  const [services, setServices] = useState([
    {
      id: 1,
      title: "Individual Counseling",
      icon: "",
    },
  ]);

  // Add new service
  const addService = () => {
    const newService = {
      id: Date.now(),
      title: "",
      icon: "",
    };
    setServices([...services, newService]);
  };

  // Update service
  const handleChange = (id, field, value) => {
    const updated = services.map((service) =>
      service.id === id ? { ...service, [field]: value } : service
    );
    setServices(updated);
  };

  // Handle icon upload
  const handleIconUpload = (id, file) => {
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      handleChange(id, "icon", imageUrl);
    }
  };

  // Delete service
  const deleteService = (id) => {
    setServices(services.filter((service) => service.id !== id));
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

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="border rounded-2xl p-5 bg-gray-50 shadow-sm flex flex-col justify-between"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-md">
                  Service {index + 1}
                </h3>

                <button
                  onClick={() => deleteService(service.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Title Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) =>
                    handleChange(service.id, "title", e.target.value)
                  }
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter service title"
                />
              </div>

              {/* Icon Upload */}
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
                      handleIconUpload(service.id, e.target.files[0])
                    }
                    className="hidden"
                  />
                </label>

                {/* Preview */}
                {service.icon && (
                  <div className="mt-3 flex justify-center">
                    <img
                      src={service.icon}
                      alt="Icon Preview"
                      className="h-16 w-16 object-contain rounded-lg"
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

export default ServicesIcon;
