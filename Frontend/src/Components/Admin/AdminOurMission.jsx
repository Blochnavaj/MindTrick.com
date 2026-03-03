import React, { useEffect, useState } from "react";
import axios from "axios";
import { UploadCloud, Save } from "lucide-react";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_BASE_URL;

function AdminOurMission() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch existing mission
  useEffect(() => {
    const fetchMission = async () => {
      try {
        const { data } = await axios.get(`${API}/api/mission`);
        if (data) {
          setTitle(data.title || "");
          setDescription(data.description || "");
          setPreviewImages(data.images || []);
        }
      } catch (error) {
        toast.error("Failed to load mission data");
      }
    };

    fetchMission();
  }, []);

  // Handle image change
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const toastId = toast.loading("Updating mission...");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      images.forEach((img) => {
        formData.append("images", img);
      });

      await axios.put(`${API}/api/mission/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          token: localStorage.getItem("adminToken"),
        },
      });

      toast.success("Mission updated successfully ✅", { id: toastId });
    } catch (error) {
      toast.error("Update failed ❌", { id: toastId });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Update Mission Section
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Mission Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Description
            </label>
            <textarea
              rows="5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Upload */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Upload Images (Multiple Allowed)
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:bg-gray-100 transition">
              <UploadCloud size={40} className="text-gray-500 mb-3" />
              <span className="text-gray-600">
                Click to upload images
              </span>
              <input
                type="file"
                multiple
                hidden
                onChange={handleImageChange}
              />
            </label>
          </div>

          {/* Preview */}
          {previewImages.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {previewImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="preview"
                  className="rounded-lg h-32 object-cover shadow-md"
                />
              ))}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            <Save size={18} />
            {loading ? "Updating..." : "Update Mission"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AdminOurMission;