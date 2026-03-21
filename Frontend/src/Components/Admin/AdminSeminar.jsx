import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Plus, X, Image as ImageIcon, Trash2, Edit, Save, UploadCloud } from "lucide-react";

const API = import.meta.env.VITE_API_BASE_URL;

function AdminSeminar() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedSectionId, setSelectedSectionId] = useState(null);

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
      paragraphs: section.paragraphs?.length > 0 ? section.paragraphs : [""],
      buttonText: section.buttonText || "",
      buttonLink: section.buttonLink || "",
      image: null,
    });

    setExistingImage(section.image || null);
    setPreviewImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    if (form.paragraphs.length > 1) {
      const updated = form.paragraphs.filter((_, i) => i !== index);
      setForm({ ...form, paragraphs: updated });
    } else {
      toast.error("At least one paragraph is required");
    }
  };

  // SINGLE IMAGE HANDLER
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setForm({ ...form, image: file });
      setPreviewImage(URL.createObjectURL(file));
      setExistingImage(null); // Hide existing image if new one is selected
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || form.paragraphs.every(p => !p.trim())) {
      return toast.error("Title and at least one paragraph are required");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("sectionType", form.sectionType);
      formData.append("title", form.title);
      formData.append("buttonText", form.buttonText);
      formData.append("buttonLink", form.buttonLink);
      
      const filteredParagraphs = form.paragraphs.filter(p => p.trim());
      formData.append("paragraphs", JSON.stringify(filteredParagraphs));

      if (form.image) {
        formData.append("image", form.image);
      }

      await axios.post(`${API}/api/healing-section`, formData);
      toast.success(selectedSectionId ? "Section Updated Successfully 🎉" : "Section Saved Successfully 🎉");

      resetForm();
      fetchSections();
    } catch {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  const deleteSection = async (id) => {
    if (!window.confirm("Are you sure you want to delete this section?")) return;
    
    try {
      setLoading(true);
      await axios.delete(`${API}/api/healing-section/${id}`);
      toast.success("Deleted Successfully");
      
      if (selectedSectionId === id) resetForm();
      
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
    <div className="p-6 md:p-10 bg-gray-50/50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Healing Seminar Sections
          </h1>
          <p className="mt-2 text-gray-500">Manage the content for your healing seminar pages</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Form Content */}
          <div className="lg:col-span-7 bg-white shadow-sm ring-1 ring-gray-900/5 rounded-2xl p-6 md:p-8 relative overflow-hidden">
            {selectedSectionId && (
              <div className="absolute top-0 right-0 bg-amber-100 text-amber-800 px-4 py-1 rounded-bl-xl text-xs font-semibold tracking-wider uppercase">
                Editing Mode
              </div>
            )}
            
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-800">
              <Edit className="w-5 h-5 text-indigo-500" />
              {selectedSectionId ? 'Update Content' : 'Add New Content'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section Placement *</label>
                  <select
                    className="w-full border-gray-200 bg-gray-50 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    value={form.sectionType}
                    onChange={(e) => setForm({ ...form, sectionType: e.target.value })}
                    disabled={selectedSectionId !== null} // Prevent changing type when editing as backend ties update to sectionType
                  >
                    <option value="top">Top Section</option>
                    <option value="bottom">Bottom Section</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter an engaging title"
                    value={form.title}
                    className="w-full border-gray-200 bg-gray-50 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />
                </div>
              </div>

              {/* Paragraphs */}
              <div className="bg-gray-50/80 p-5 rounded-xl border border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="block text-sm font-medium text-gray-700">Paragraph Content *</h3>
                </div>
                
                <div className="space-y-3">
                  {form.paragraphs.map((para, index) => (
                    <div key={index} className="flex gap-3 items-start group">
                      <div className="flex-1 reltiave">
                        <textarea
                          required
                          rows="3"
                          placeholder={`Paragraph ${index + 1} text...`}
                          className="w-full border-gray-200 bg-white text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none resize-none"
                          value={para}
                          onChange={(e) => handleParagraphChange(e.target.value, index)}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeParagraph(index)}
                        className="bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-700 p-3 rounded-xl transition opacity-70 hover:opacity-100 flex-shrink-0"
                        title="Remove Paragraph"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addParagraph}
                  className="inline-flex items-center gap-2 text-indigo-600 font-medium text-sm hover:text-indigo-800 transition py-2 px-3 hover:bg-indigo-50 rounded-lg -ml-3"
                >
                  <Plus className="w-4 h-4" /> Add Another Paragraph
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Button Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Register Now"
                    value={form.buttonText}
                    className="w-full border-gray-200 bg-gray-50 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Button Link</label>
                  <input
                    type="text"
                    placeholder="e.g. https://link.com or /register"
                    value={form.buttonLink}
                    className="w-full border-gray-200 bg-gray-50 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500 p-3 rounded-xl transition border outline-none"
                    onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
                  />
                </div>
              </div>

              {/* IMAGE SECTION */}
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-indigo-400 transition bg-gray-50/50">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label 
                  htmlFor="image-upload" 
                  className="cursor-pointer flex flex-col items-center justify-center space-y-3"
                >
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-semibold text-indigo-600">Click to upload</span>
                    <span className="text-gray-500"> or drag and drop</span>
                    <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                  </div>
                </label>

                {/* Previews */}
                {(previewImage || existingImage) && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-3 flex items-center justify-center gap-2">
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                      {previewImage ? "New Image Preview" : "Current Image"}
                    </p>
                    <div className="relative inline-block">
                      <img
                        src={previewImage || existingImage}
                        alt="Preview"
                        className="h-40 w-auto rounded-xl shadow-md object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewImage(null);
                          setExistingImage(null);
                          setForm({ ...form, image: null });
                        }}
                        className="absolute -top-3 -right-3 bg-red-100 text-red-600 p-1.5 rounded-full hover:bg-red-200 transition shadow-sm"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 pt-4">
                {selectedSectionId && (
                   <button
                     type="button"
                     onClick={resetForm}
                     className="px-6 py-3.5 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
                   >
                     Cancel Edit
                   </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 flex justify-center items-center gap-2 py-3.5 rounded-xl font-semibold text-white transition shadow-sm ${
                    loading
                      ? "bg-indigo-400 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 hover:shadow"
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                       <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      {selectedSectionId ? "Update Section" : "Save Section"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Existing Sections Side Panel */}
          <div className="lg:col-span-5 h-[calc(100vh-8rem)] overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-xl font-bold mb-6 text-gray-800 sticky top-0 bg-gray-50/95 py-2 backdrop-blur-sm z-10">
              Manage Live Sections ({sections.length})
            </h2>

            {sections.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <ImageIcon className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium tracking-wide">No sections added yet</p>
                <p className="text-sm text-gray-400 mt-2">Use the form to create your first content block.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sections.map((sec) => (
                  <div
                    key={sec._id}
                    className={`bg-white border rounded-2xl p-5 shadow-sm transition-all hover:shadow-md ${selectedSectionId === sec._id ? 'border-indigo-400 ring-1 ring-indigo-400/30' : 'border-gray-100'}`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider capitalize mb-3 ${
                          sec.sectionType === 'top' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                        }`}>
                          {sec.sectionType} Placement
                        </span>
                        <h3 className="font-bold text-gray-900 truncate text-lg">{sec.title}</h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {sec.paragraphs?.[0] || 'No paragraphs added'}
                        </p>
                      </div>
                      
                      {sec.image && (
                         <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                           <img src={sec.image} alt="section" className="w-full h-full object-cover" />
                         </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2 mt-5 pt-4 border-t border-gray-50">
                      <button
                        onClick={() => handleEdit(sec)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl transition font-medium text-sm ${
                          selectedSectionId === sec._id 
                          ? 'bg-indigo-50 text-indigo-700' 
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <Edit className="w-4 h-4" />
                        {selectedSectionId === sec._id ? 'Editing' : 'Edit'}
                      </button>

                      <button
                        onClick={() => deleteSection(sec._id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white py-2 rounded-xl transition font-medium text-sm group"
                      >
                        <Trash2 className="w-4 h-4 group-hover:animate-bounce" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSeminar;