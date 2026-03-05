import React, { useState, useEffect } from "react";
import { Upload, Save } from "lucide-react";
import { getAuth } from "firebase/auth";

function AdminChangeLogo() {
  const [currentLogo, setCurrentLogo] = useState(null);
  const [previewLogo, setPreviewLogo] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/site/logo`;

  useEffect(() => {
    fetchLogo();
  }, []);

  const fetchLogo = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data?.logo) setCurrentLogo(data.logo);
    } catch (error) {
      console.error("Error fetching logo:", error);
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    setSelectedFile(file);
    setPreviewLogo(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    if (!selectedFile) {
      alert("Please select a logo first");
      return;
    }

    try {
      setLoading(true);
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        alert("You must be logged in");
        return;
      }

      const token = await user.getIdToken();
      const formData = new FormData();
      formData.append("logo", selectedFile);

      const res = await fetch(API_URL, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Logo Updated Successfully!");
        setPreviewLogo(null);
        setSelectedFile(null);
        fetchLogo();
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">

      <div className="max-w-4xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg p-4 sm:p-6 lg:p-10">

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 sm:mb-8">
          Change Website Logo
        </h2>

        {/* Current Logo */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold mb-3">
            Current Logo
          </h3>

          <div className="border rounded-lg sm:rounded-xl p-4 sm:p-6 flex justify-center items-center bg-gray-50 min-h-[80px] sm:min-h-[100px]">
            {currentLogo ? (
              <img
                src={currentLogo}
                alt="Current Logo"
                className="max-h-16 sm:max-h-20 object-contain"
              />
            ) : (
              <p className="text-gray-400 text-sm">
                No logo uploaded yet
              </p>
            )}
          </div>
        </div>

        {/* Upload Section */}
        <div className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold mb-3">
            Upload New Logo
          </h3>

          <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-gray-300 rounded-lg sm:rounded-xl p-6 sm:p-8 cursor-pointer hover:border-sky-500 transition text-center">
            <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500 mb-2" />
            <span className="text-gray-600 text-xs sm:text-sm">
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

        {/* Preview */}
        {previewLogo && (
          <div className="mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg font-semibold mb-3">
              Preview
            </h3>
            <div className="border rounded-lg sm:rounded-xl p-4 sm:p-6 flex justify-center items-center bg-gray-50">
              <img
                src={previewLogo}
                alt="Preview Logo"
                className="max-h-16 sm:max-h-20 object-contain"
              />
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-center sm:justify-start">
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-lg sm:rounded-xl transition w-full sm:w-auto text-sm sm:text-base"
          >
            <Save size={18} />
            {loading ? "Uploading..." : "Save Logo"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default AdminChangeLogo;