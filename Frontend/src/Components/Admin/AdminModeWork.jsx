import React, { useState } from "react";

function AdminModeWork() {
  const [slides, setSlides] = useState([
    {
      id: 1,
      title: "Why Choose Online Therapy?",
      description:
        "Our online counseling sessions make it easy and safe to talk with a psychologist anytime, from anywhere.",
      image:
        "https://media.istockphoto.com/id/1363659665/vector/psychologist-doctor-online-consultation-psychotherapy-practice-psychological-help.jpg?s=612x612&w=0&k=20&c=NDy1JzeXlWjX42ofCj4mXcygSLBf4bpNvMkJ_-DdRJQ=",
      order: 1,
    },
  ]);

  const [selectedSlide, setSelectedSlide] = useState(slides[0]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedSlide({ ...selectedSlide, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setSelectedSlide({ ...selectedSlide, image: imageURL });
    }
  };

  const handleSave = () => {
    const updatedSlides = slides.map((slide) =>
      slide.id === selectedSlide.id ? selectedSlide : slide
    );
    setSlides(updatedSlides);
    alert("Slide Updated (UI Only)");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* LEFT SIDE - FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-6">
            Edit Mode Work Section
          </h2>

          {/* Title */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Slide Title
            </label>
            <input
              type="text"
              name="title"
              value={selectedSlide.title}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows="5"
              value={selectedSlide.description}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Order */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Slide Order
            </label>
            <input
              type="number"
              name="order"
              value={selectedSlide.order}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Change Image
            </label>
            <input
              type="file"
              onChange={handleImageChange}
              className="w-full"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Save Changes
          </button>
        </div>

        {/* RIGHT SIDE - LIVE PREVIEW */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-6">
            Live Preview
          </h2>

          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={selectedSlide.image}
              alt="Preview"
              className="w-full h-[300px] object-cover"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">
              {selectedSlide.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedSlide.description}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminModeWork;
