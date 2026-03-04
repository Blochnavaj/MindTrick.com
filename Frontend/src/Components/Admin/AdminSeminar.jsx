 import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_BASE_URL;

function AdminSeminar() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
 
  const [form, setForm] = useState({
    sectionType: "top",
    title: "",
    paragraphs: [""],
    buttonText: "",
    buttonLink: "",
    image: null,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);

  useEffect(() => {
    fetchSections();
  }, []);

  const fetchSections = async () => {
    try {
      const { data } = await axios.get(`${API}/api/healing-section`);
      setSections(data);
    } catch {
      toast.error("Failed to fetch sections");
    }
  };

  // LOAD EXISTING SECTION INTO FORM
  const handleEdit = (section) => {
    setSelectedSectionId(section._id);

    setForm({
      sectionType: section.sectionType,
      title: section.title,
      paragraphs: section.paragraphs || [""],
      buttonText: section.buttonText || "",
      buttonLink: section.buttonLink || "",
      image: null,
    });

    setExistingImage(section.image || null);
    setPreviewImage(null);
  };

  const handleParagraphChange = (value, index) => {
    const updated = [...form.paragraphs];
    updated[index] = value;
    setForm({ ...form, paragraphs: updated });
  };

  const addParagraph = () => {
    setForm({ ...form, paragraphs: [...form.paragraphs, ""] });
  };

  const removeParagraph = (index) => {
    const updated = form.paragraphs.filter((_, i) => i !== index);
    setForm({ ...form, paragraphs: updated });
  };

  // SINGLE IMAGE HANDLER
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm({ ...form, image: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("sectionType", form.sectionType);
      formData.append("title", form.title);
      formData.append("buttonText", form.buttonText);
      formData.append("buttonLink", form.buttonLink);
      formData.append("paragraphs", JSON.stringify(form.paragraphs));

      if (form.image) {
        formData.append("image", form.image);
      }

await axios.post(`${API}/api/healing-section`, formData);
      toast.success("Section Saved Successfully 🎉");

      resetForm();
      fetchSections();
    } catch {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  const deleteSection = async (id) => {
    try {
      setLoading(true);
      await axios.delete(`${API}/api/healing-section/${id}`);
      toast.success("Deleted Successfully");
      fetchSections();
    } catch {
      toast.error("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      sectionType: "top",
      title: "",
      paragraphs: [""],
      buttonText: "",
      buttonLink: "",
      image: null,
    });
    setPreviewImage(null);
    setExistingImage(null);
    setSelectedSectionId(null);
  };

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl p-8">

        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Manage Healing Seminar Section
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <select
            className="w-full border p-3 rounded-lg"
            value={form.sectionType}
            onChange={(e) =>
              setForm({ ...form, sectionType: e.target.value })
            }
          >
            <option value="top">Top Section</option>
            <option value="bottom">Bottom Section</option>
          </select>

          <input
            type="text"
            placeholder="Section Title"
            value={form.title}
            className="w-full border p-3 rounded-lg"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          {/* Paragraphs */}
          <div>
            <h3 className="font-semibold mb-3">Paragraphs</h3>
            {form.paragraphs.map((para, index) => (
              <div key={index} className="flex gap-3 mb-3">
                <textarea
                  className="w-full border p-3 rounded-lg"
                  value={para}
                  onChange={(e) =>
                    handleParagraphChange(e.target.value, index)
                  }
                />
                <button
                  type="button"
                  onClick={() => removeParagraph(index)}
                  className="bg-red-500 text-white px-3 rounded-lg"
                >
                  X
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addParagraph}
              className="text-blue-600 font-semibold"
            >
              + Add Paragraph
            </button>
          </div>

          <input
            type="text"
            placeholder="Button Text"
            value={form.buttonText}
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, buttonText: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Button Link"
            value={form.buttonLink}
            className="w-full border p-3 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, buttonLink: e.target.value })
            }
          />

          {/* IMAGE SECTION */}
          <div>
            <label className="block mb-2 font-semibold">Upload Image</label>
            <input
              type="file"
              onChange={handleImageChange}
              className="w-full"
            />

            {/* Existing Image */}
            {existingImage && !previewImage && (
              <div className="mt-4">
                <p className="text-sm mb-2 text-gray-500">
                  Current Image:
                </p>
                <img
                  src={existingImage}
                  alt="existing"
                  className="h-40 rounded-xl shadow"
                />
              </div>
            )}

            {/* New Preview */}
            {previewImage && (
              <div className="mt-4">
                <p className="text-sm mb-2 text-gray-500">
                  New Image Preview:
                </p>
                <img
                  src={previewImage}
                  alt="preview"
                  className="h-40 rounded-xl shadow"
                />
              </div>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Saving..." : "Save Section"}
          </button>
        </form>

        {/* Existing Sections */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4">Existing Sections</h2>

          {sections.map((sec) => (
            <div
              key={sec._id}
              className="border p-4 rounded-xl mb-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold capitalize">{sec.sectionType}</p>
                <p>{sec.title}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(sec)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteSection(sec._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminSeminar;