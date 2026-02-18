 import React, { useState, useEffect } from "react";
import { Upload, Save } from "lucide-react";
import { getAuth } from "firebase/auth";

function AdminChangeLogo() {
  const [currentLogo, setCurrentLogo] = useState(null);
  const [previewLogo, setPreviewLogo] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:3000/api/site/logo";

  // 🔥 1️⃣ Fetch current logo from backend
  useEffect(() => {
    fetchLogo();
  }, []);

  const fetchLogo = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data?.logo) {
        setCurrentLogo(data.logo);
      }
    } catch (error) {
      console.error("Error fetching logo:", error);
    }
  };

  // 🔥 2️⃣ Handle file selection
  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Optional: limit file size (2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    setSelectedFile(file);
    setPreviewLogo(URL.createObjectURL(file));
  };

  // 🔥 3️⃣ Upload logo to backend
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
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Logo Updated Successfully!");
        setPreviewLogo(null);
        setSelectedFile(null);
        fetchLogo(); // refresh logo from DB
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
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          Change Website Logo
        </h2>

        {/* Current Logo */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">Current Logo</h3>

          <div className="border rounded-xl p-6 flex justify-center items-center bg-gray-50 min-h-[100px]">
            {currentLogo ? (
              <img
                src={currentLogo}
                alt="Current Logo"
                className="max-h-20 object-contain"
              />
            ) : (
              <p className="text-gray-400">No logo uploaded yet</p>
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

        {/* Save Button */}
        <div>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition w-full sm:w-auto"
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
