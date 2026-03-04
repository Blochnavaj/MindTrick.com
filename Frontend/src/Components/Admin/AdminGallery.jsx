 import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Upload, Trash2, Save, ImagePlus } from "lucide-react";

function AdminGallery() {
  const API = import.meta.env.VITE_API_BASE_URL;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // ============================
  // Fetch Settings + Images
  // ============================
  const fetchData = async () => {
    try {
      const settingsRes = await axios.get(`${API}/api/gallery-settings`);
      if (settingsRes.data.data) {
        setTitle(settingsRes.data.data.title);
        setDescription(settingsRes.data.data.description);
      }

      const imagesRes = await axios.get(`${API}/api/gallery/all`);
      setGalleryImages(imagesRes.data.data);
    } catch (error) {
      toast.error("Failed to load gallery data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ============================
  // Save Heading
  // ============================
  const handleSaveHeading = async () => {
    if (!title || !description)
      return toast.error("Title and Description required");

    try {
      await axios.post(`${API}/api/gallery-settings/save`, {
        title,
        description,
      });

      toast.success("Gallery heading saved");
    } catch (error) {
      toast.error("Failed to save heading");
    }
  };

  // ============================
  // Handle Multiple Images
  // ============================
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);

    const previews = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);
  };

  // ============================
  // Upload Multiple Images
  // ============================
  const handleUploadImages = async () => {
    if (images.length === 0)
      return toast.error("Select images first");

    const formData = new FormData();
    images.forEach((img) => formData.append("images", img));

    try {
      setLoading(true);

      await axios.post(`${API}/api/gallery/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Images uploaded successfully");

      setImages([]);
      setPreviewImages([]);

      fetchData();
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // Delete Image
  // ============================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    try {
      await axios.delete(`${API}/api/gallery/delete/${id}`);
      toast.success("Image deleted");
      fetchData();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* PAGE TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
          Manage Gallery
        </h2>

        {/* ================= HEADING SECTION ================= */}
        <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 mb-12">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Save size={20} /> Gallery Heading
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />
            </div>

          </div>

          <button
            onClick={handleSaveHeading}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
          >
            Save Heading
          </button>
        </div>

        {/* ================= IMAGE UPLOAD SECTION ================= */}
        <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 mb-12">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <ImagePlus size={20} /> Upload Images
          </h3>

          <label className="flex items-center justify-center border-2 border-dashed rounded-2xl p-8 cursor-pointer hover:bg-gray-50 transition">
            <Upload className="mr-2" />
            Select Multiple Images
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />
          </label>

          {/* Preview Section */}
          {previewImages.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {previewImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Preview"
                  className="h-32 w-full object-cover rounded-xl shadow"
                />
              ))}
            </div>
          )}

          {previewImages.length > 0 && (
            <button
              onClick={handleUploadImages}
              disabled={loading}
              className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition"
            >
              {loading ? "Uploading..." : "Upload Images"}
            </button>
          )}
        </div>

        {/* ================= IMAGE LIST ================= */}
        <div>
          <h3 className="text-xl font-semibold mb-6">
            Uploaded Images
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden group"
              >
                <img
                  src={item.image}
                  alt="Gallery"
                  className="w-full h-[250px] object-cover group-hover:scale-105 transition"
                />

                <div className="p-4">
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex items-center gap-2 text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {galleryImages.length === 0 && (
            <p className="text-gray-500 mt-6 text-center">
              No images uploaded yet.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminGallery;