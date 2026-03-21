import React, { useEffect, useState, useRef } from "react";
import { Plus, Trash2, Upload, Save, Image as ImageIcon, Layers } from "lucide-react";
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
      formData.append("title", "New Presentation Slide");
      formData.append("description", "Enter an engaging description here to explain your process.");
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

      toast.success("Slide added successfully ✨");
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
    if (!file) return;

    // Quick validation
    if (!file.type.startsWith('image/')) {
      toast.error("Please select a valid image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size exceeds 2MB limit");
      return;
    }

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
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 lg:p-10 relative overflow-hidden">

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-50/50 rounded-bl-full -z-10"></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <Layers className="text-indigo-600" size={28} />
              "How It Works" Flow
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-lg">
              Design and sequence the instructional slides that will guide new users through their exciting journey.
            </p>
          </div>

          <button
            onClick={addSlide}
            disabled={addLoading}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/10 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
          >
            {addLoading ? (
              <span className="animate-pulse">Creating...</span>
            ) : (
              <>
                <Plus size={18} />
                Create Slide
              </>
            )}
          </button>
        </div>

        {/* Slides Container */}
        <div className="space-y-8 lg:space-y-10 relative z-10">
          {slides.length === 0 ? (
            <div className="py-16 text-center text-slate-500 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <ImageIcon size={48} className="mx-auto mb-4 text-slate-300" />
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No slides found</h3>
              <p>Click "Create Slide" above to start designing your onboarding experience.</p>
            </div>
          ) : (
            slides.map((slide, index) => (
              <div
                key={slide._id}
                className="group border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white shadow-sm hover:shadow-md hover:border-indigo-300 transition-all duration-300 relative overflow-hidden flex flex-col"
              >
                {/* Active left-border ribbon on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-200 group-hover:bg-indigo-500 transition-colors"></div>

                {/* Slide Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm border border-indigo-200 shadow-sm">
                      {index + 1}
                    </span>
                    <h3 className="font-semibold text-slate-800 text-lg">
                      Slide Configuration
                    </h3>
                  </div>

                  <button
                    onClick={() => deleteSlide(slide._id)}
                    disabled={deleteLoadingId === slide._id}
                    className="flex items-center justify-center gap-1.5 text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors font-medium text-sm w-full sm:w-auto focus:ring-2 focus:ring-red-200"
                  >
                    {deleteLoadingId === slide._id ? (
                      <span className="animate-pulse">Deleting...</span>
                    ) : (
                      <>
                        <Trash2 size={16} />
                        Remove
                      </>
                    )}
                  </button>
                </div>

                {/* Main Editor Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pl-2">

                  {/* Left Side: Content Fields */}
                  <div className="space-y-5 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Slide Heading
                        </label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) =>
                            handleChange(slide._id, "title", e.target.value)
                          }
                          placeholder="e.g. Choose Your Therapist"
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                          Description Copy
                        </label>
                        <textarea
                          rows="4"
                          value={slide.description}
                          onChange={(e) =>
                            handleChange(slide._id, "description", e.target.value)
                          }
                          placeholder="Provide context or instructions for this step..."
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none resize-y"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end lg:justify-start">
                      <button
                        onClick={() => saveSlide(slide)}
                        disabled={loadingId === slide._id}
                        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow active:scale-95 font-medium px-6 py-2.5 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed w-full lg:w-auto text-sm sm:text-base"
                      >
                        {loadingId === slide._id ? (
                          <span className="animate-pulse flex items-center gap-2"><Save size={18} /> Saving Slide...</span>
                        ) : (
                          <>
                            <Save size={18} />
                            Save Changes
                          </>
                        )}
                      </button>
                    </div>

                  </div>

                  {/* Right Side: Media Asset */}
                  <div className="flex flex-col">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Visual Asset
                    </label>

                    <div className="flex-1 flex flex-col border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50 hover:bg-indigo-50/30 rounded-xl overflow-hidden transition-colors relative min-h-[220px]">

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(slide._id, e.target.files[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                        title="Click to upload"
                      />

                      {slide.image ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-4 relative z-10 w-full">
                          <span className="absolute top-2 right-2 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded shadow-sm opacity-90 backdrop-blur-sm z-30 pointer-events-none">Change Image</span>
                          {/* Checkerboard backdrop to ensure transparent images show beautifully */}
                          <div className="absolute inset-0 opacity-[0.03] bg-[length:16px_16px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,8px_8px] -z-10 pointer-events-none"></div>
                          <img
                            src={slide.image}
                            alt="Slide Visual Asset"
                            className="max-h-40 sm:max-h-48 object-contain rounded drop-shadow-md z-10 pointer-events-none"
                          />
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500 z-10 pointer-events-none">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 text-slate-400 group-hover:text-indigo-500 group-hover:scale-110 transition-transform">
                            <Upload className="w-6 h-6" />
                          </div>
                          <span className="text-sm font-medium text-slate-700">Drop an image here</span>
                          <span className="text-xs text-slate-400 mt-1">or click to browse from your device</span>
                          <span className="text-[10px] uppercase font-bold text-slate-300 mt-3 border border-slate-200 px-2 py-1 rounded">2MB Limit</span>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminModeWork;
