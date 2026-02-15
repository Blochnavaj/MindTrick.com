import React, { useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";

function AdminModeWork() {
  const [slides, setSlides] = useState([
    {
      id: 1,
      title: "Why Choose Online Therapy?",
      description:
        "Our online counseling sessions make it easy and safe to talk with a psychologist anytime, from anywhere.",
      image:
        "https://media.istockphoto.com/id/1363659665/vector/psychologist-doctor-online-consultation-psychotherapy-practice-psychological-help.jpg",
    },
  ]);

  // Add new slide
  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: "",
      description: "",
      image: "",
    };
    setSlides([...slides, newSlide]);
  };

  // Update slide
  const handleChange = (id, field, value) => {
    const updatedSlides = slides.map((slide) =>
      slide.id === id ? { ...slide, [field]: value } : slide
    );
    setSlides(updatedSlides);
  };

  // Image upload preview
  const handleImageUpload = (id, file) => {
    const imageUrl = URL.createObjectURL(file);
    handleChange(id, "image", imageUrl);
  };

  // Delete slide
  const deleteSlide = (id) => {
    setSlides(slides.filter((slide) => slide.id !== id));
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage How It Works Slides
          </h2>

          <button
            onClick={addSlide}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Plus size={18} />
            Add Slide
          </button>
        </div>

        {/* Slides List */}
        <div className="space-y-8">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="border rounded-2xl p-6 bg-gray-50 shadow-sm"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">
                  Slide {index + 1}
                </h3>

                <button
                  onClick={() => deleteSlide(slide.id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Left Side - Text Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) =>
                        handleChange(slide.id, "title", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter slide title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Description
                    </label>
                    <textarea
                      rows="4"
                      value={slide.description}
                      onChange={(e) =>
                        handleChange(slide.id, "description", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Enter slide description"
                    />
                  </div>

                  <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
                    <Save size={16} />
                    Save Slide
                  </button>
                </div>

                {/* Right Side - Image Upload */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Upload Image
                  </label>

                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-blue-500 transition">
                    <Upload className="w-6 h-6 text-gray-500 mb-2" />
                    <span className="text-sm text-gray-600">
                      Click to upload image
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(slide.id, e.target.files[0])
                      }
                      className="hidden"
                    />
                  </label>

                  {slide.image && (
                    <div className="mt-4 border rounded-xl p-4 bg-white flex justify-center">
                      <img
                        src={slide.image}
                        alt="Preview"
                        className="max-h-40 object-contain rounded-lg"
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

export default AdminModeWork;
