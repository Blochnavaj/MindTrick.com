import React, { useState } from "react";
import { Upload, Trash2, Save } from "lucide-react";

function AdminChangeLogo() {
  const [currentLogo, setCurrentLogo] = useState(
    "https://via.placeholder.com/150x60?text=Current+Logo"
  );
  const [previewLogo, setPreviewLogo] = useState(null);

  // Handle file change
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreviewLogo(imageUrl);
    }
  };

  // Save logo
  const handleSave = () => {
    if (previewLogo) {
      setCurrentLogo(previewLogo);
      setPreviewLogo(null);
      alert("Logo Updated Successfully!");
    }
  };

  // Delete logo
  const handleDelete = () => {
    setCurrentLogo(null);
    setPreviewLogo(null);
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Change Website Logo
        </h2>

        {/* Current Logo */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Current Logo</h3>

          <div className="border rounded-xl p-6 flex justify-center items-center bg-gray-50">
            {currentLogo ? (
              <img
                src={currentLogo}
                alt="Current Logo"
                className="max-h-20 object-contain"
              />
            ) : (
              <p className="text-gray-400">No logo available</p>
            )}
          </div>
        </div>

        {/* Upload Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Upload New Logo</h3>

          <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 transition">
            <Upload className="w-8 h-8 text-gray-500 mb-2" />
            <span className="text-gray-600 text-sm">
              Click to upload or drag & drop
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Preview Section */}
        {previewLogo && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3">Preview</h3>
            <div className="border rounded-xl p-6 flex justify-center items-center bg-gray-50">
              <img
                src={previewLogo}
                alt="Preview Logo"
                className="max-h-20 object-contain"
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSave}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition w-full sm:w-auto"
          >
            <Save size={18} />
            Save Logo
          </button>

          <button
            onClick={handleDelete}
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl transition w-full sm:w-auto"
          >
            <Trash2 size={18} />
            Delete Logo
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminChangeLogo;
