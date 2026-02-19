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
        "http://localhost:3000/api/how-it-works"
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
      "http://localhost:3000/api/how-it-works",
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
        `http://localhost:3000/api/how-it-works/${slide._id}`,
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
        `http://localhost:3000/api/how-it-works/${id}`,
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
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Manage How It Works Slides
          </h2>

          <button
            onClick={addSlide}
            disabled={addLoading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition disabled:opacity-50"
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
        <div className="space-y-8">
          {slides.map((slide, index) => (
            <div
              key={slide._id}
              className="border rounded-2xl p-6 bg-gray-50 shadow-sm"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">
                  Slide {index + 1}
                </h3>

                <button
                  onClick={() => deleteSlide(slide._id)}
                  disabled={deleteLoadingId === slide._id}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700 disabled:opacity-50"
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

              <div className="grid md:grid-cols-2 gap-6">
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
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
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
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <button
                    onClick={() => saveSlide(slide)}
                    disabled={loadingId === slide._id}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50"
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
                        handleImageUpload(slide._id, e.target.files[0])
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
