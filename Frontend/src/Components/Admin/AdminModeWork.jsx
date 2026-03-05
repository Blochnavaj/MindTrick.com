import React, { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Save } from "lucide-react";
import toast from "react-hot-toast";
import { getAuth } from "firebase/auth";

function AdminModeWork() {
  const [slides, setSlides] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);
  const [addLoading, setAddLoading] = useState(false);

  const auth = getAuth();

  // 🔥 Get Fresh Firebase Token
  const getToken = async () => {
    const user = auth.currentUser;
    if (!user) {
      toast.error("User not logged in ❌");
      return null;
    }
    return await user.getIdToken(true);
  };

  // 🔥 Fetch Slides
  const fetchSlides = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/how-it-works`
      );

      if (!res.ok) throw new Error("Failed to fetch slides");

      const data = await res.json();
      setSlides(data);
    } catch (error) {
      toast.error("Failed to fetch slides ❌");
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  // ➕ Add Slide
  const addSlide = async () => {
    try {
      setAddLoading(true);

      const token = await getToken();
      if (!token) return;

      const formData = new FormData();
      formData.append("title", "New Slide");
      formData.append("description", "Description");
      formData.append("order", slides.length);

      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/how-it-works`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Slide added successfully ✅");
      fetchSlides();
    } catch (error) {
      toast.error(error.message || "Failed to add slide ❌");
    } finally {
      setAddLoading(false);
    }
  };



  // 🔄 Handle Input Change
  const handleChange = (id, field, value) => {
    setSlides((prev) =>
      prev.map((slide) =>
        slide._id === id ? { ...slide, [field]: value } : slide
      )
    );
  };

  // 💾 Save Slide
  const saveSlide = async (slide) => {
    try {
      setLoadingId(slide._id);

      const token = await getToken();
      if (!token) return;

      const formData = new FormData();
      formData.append("title", slide.title);
      formData.append("description", slide.description);
      formData.append("order", slide.order || 0);

      if (slide.newImage) {
        formData.append("image", slide.newImage);
      }

      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/how-it-works/${slide._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Slide updated successfully ✅");
      fetchSlides();
    } catch (error) {
      toast.error(error.message || "Update failed ❌");
    } finally {
      setLoadingId(null);
    }
  };

  // 🖼 Upload Image Preview
  const handleImageUpload = (id, file) => {
    setSlides((prev) =>
      prev.map((slide) =>
        slide._id === id
          ? {
            ...slide,
            image: URL.createObjectURL(file),
            newImage: file,
          }
          : slide
      )
    );
  };

  // ❌ Delete Slide
  const deleteSlide = async (id) => {
    try {
      setDeleteLoadingId(id);

      const token = await getToken();
      if (!token) return;

      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/how-it-works/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Slide deleted successfully 🗑️");
      fetchSlides();
    } catch (error) {
      toast.error(error.message || "Delete failed ❌");
    } finally {
      setDeleteLoadingId(null);
    }
  };

  return (
    <div className="w-full">

      <div className="max-w-6xl mx-auto bg-white rounded-xl lg:rounded-2xl shadow-sm lg:shadow-md p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            Manage How It Works Slides
          </h2>

          <button
            onClick={addSlide}
            disabled={addLoading}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 w-full sm:w-auto text-sm sm:text-base"
          >
            {addLoading ? "Adding..." : (
              <>
                <Plus size={18} />
                Add Slide
              </>
            )}
          </button>
        </div>

        {/* Slides */}
        <div className="space-y-6 lg:space-y-8">
          {slides.map((slide, index) => (
            <div
              key={slide._id}
              className="border rounded-xl lg:rounded-2xl p-4 sm:p-6 bg-gray-50 shadow-sm"
            >

              {/* Slide Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <h3 className="font-semibold text-base sm:text-lg">
                  Slide {index + 1}
                </h3>

                <button
                  onClick={() => deleteSlide(slide._id)}
                  disabled={deleteLoadingId === slide._id}
                  className="flex items-center justify-center gap-1 text-red-500 hover:text-red-700 disabled:opacity-50 text-sm w-full sm:w-auto"
                >
                  {deleteLoadingId === slide._id
                    ? "Deleting..."
                    : (
                      <>
                        <Trash2 size={16} />
                        Delete
                      </>
                    )}
                </button>
              </div>

              {/* Responsive Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Left Side */}
                <div className="space-y-4">

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) =>
                        handleChange(slide._id, "title", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 text-sm sm:text-base focus:ring-2 focus:ring-sky-500 outline-none"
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
                        handleChange(slide._id, "description", e.target.value)
                      }
                      className="w-full border rounded-lg p-3 text-sm sm:text-base focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>

                  <button
                    onClick={() => saveSlide(slide)}
                    disabled={loadingId === slide._id}
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 w-full sm:w-auto text-sm sm:text-base"
                  >
                    {loadingId === slide._id
                      ? "Saving..."
                      : (
                        <>
                          <Save size={16} />
                          Save Slide
                        </>
                      )}
                  </button>

                </div>

                {/* Right Side */}
                <div>

                  <label className="block text-sm font-medium mb-2">
                    Upload Image
                  </label>

                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-5 sm:p-6 cursor-pointer hover:border-sky-500 transition text-center">
                    <Upload className="w-6 h-6 text-gray-500 mb-2" />
                    <span className="text-xs sm:text-sm text-gray-600">
                      Click to upload image
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(slide._id, e.target.files[0])
                      }
                      className="hidden"
                    />
                  </label>

                  {slide.image && (
                    <div className="mt-4 border rounded-lg p-3 bg-white flex justify-center">
                      <img
                        src={slide.image}
                        alt="Preview"
                        className="max-h-32 sm:max-h-40 object-contain rounded-lg"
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
