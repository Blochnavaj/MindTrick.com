import React, { useState, useEffect, useRef } from "react";
import { Upload, Save, Image as ImageIcon } from "lucide-react";
import { getAuth } from "firebase/auth";
import toast from "react-hot-toast";

function AdminChangeLogo() {
  const [currentLogo, setCurrentLogo] = useState(null);
  const [previewLogo, setPreviewLogo] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef(null);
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
      toast.error("Error fetching current logo");
    }
  };

  const processFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please select a valid image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size must be less than 2MB");
      return;
    }

    setSelectedFile(file);
    setPreviewLogo(URL.createObjectURL(file));
  };

  const handleLogoChange = (e) => {
    processFile(e.target.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleSave = async () => {
    if (!selectedFile) {
      toast.error("Please select a logo first");
      return;
    }

    try {
      setLoading(true);
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) {
        toast.error("You must be logged in");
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
        toast.success("Logo Updated Successfully! ✨");
        setPreviewLogo(null);
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        fetchLogo();
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:p-10">

        <div className="mb-8 border-b border-gray-100 pb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Website Logo
          </h2>
          <p className="text-gray-500 mt-2 text-sm">Upload and manage the primary logo for your application.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pl-2">

          {/* Left Column: Current & Preview Logo */}
          <div className="space-y-8">
            {/* Current Logo */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                <ImageIcon size={16} className="text-gray-400" />
                Live Logo
              </h3>
              <div className="border border-gray-100 rounded-2xl p-6 sm:p-8 flex justify-center items-center bg-gray-50/50 min-h-[160px] relative overflow-hidden group">
                {currentLogo ? (
                  <>
                    {/* Subtle checkerboard for transparency visualization */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[length:20px_20px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,10px_10px]"></div>
                    <img
                      src={currentLogo}
                      alt="Current Logo"
                      className="max-h-24 sm:max-h-28 object-contain relative z-10 transition-transform duration-300 group-hover:scale-105"
                    />
                  </>
                ) : (
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ImageIcon className="text-gray-300" size={24} />
                    </div>
                    <p className="text-gray-400 text-sm font-medium">No logo uploaded yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Preview */}
            {previewLogo && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-4 flex items-center gap-2">
                  New Logo Preview
                </h3>
                <div className="border border-indigo-100 rounded-2xl p-6 flex justify-center items-center bg-indigo-50/30 min-h-[160px] shadow-sm relative overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.03] bg-[length:20px_20px] bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,white_25%,white_75%,#000_75%,#000)] bg-[position:0_0,10px_10px]"></div>
                  <img
                    src={previewLogo}
                    alt="Preview Logo"
                    className="max-h-24 sm:max-h-28 object-contain relative z-10 drop-shadow-md"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Upload Controls */}
          <div className="flex flex-col h-full mt-0 lg:mt-0">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4">
              Upload New
            </h3>

            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center w-full flex-grow min-h-[220px] rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-300 text-center border-2 border-dashed ${isDragOver
                  ? "border-indigo-500 bg-indigo-50/50 scale-[1.02]"
                  : previewLogo
                    ? "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                    : "border-gray-300 bg-gray-50/30 hover:border-indigo-400 hover:bg-indigo-50/30"
                }`}
            >
              <div className={`p-4 rounded-full mb-4 transition-colors ${isDragOver ? "bg-indigo-100 text-indigo-600" : "bg-white shadow-sm text-gray-400 group-hover:text-indigo-500 group-hover:shadow-md"
                }`}>
                <Upload className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <span className="text-gray-700 font-medium text-base mb-1">
                {isDragOver ? "Drop image here" : "Click or drag image to upload"}
              </span>
              <span className="text-gray-400 text-xs sm:text-sm max-w-[200px] leading-relaxed">
                SVG, PNG, JPG or GIF (max. 2MB)
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className="hidden"
              />
            </label>

            {/* Save Button */}
            <div className="mt-8">
              <button
                onClick={handleSave}
                disabled={loading || !selectedFile}
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-medium transition-all duration-300 ${!selectedFile
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : loading
                      ? "bg-indigo-500 text-white cursor-wait opacity-80"
                      : "bg-gray-900 hover:bg-gray-800 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
                  } text-sm sm:text-base`}
              >
                <Save size={20} className={loading ? "animate-pulse" : ""} />
                {loading ? "Saving Logo..." : "Save New Logo"}
              </button>
              {selectedFile && !loading && (
                <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center gap-1.5">
                  Ready to upload <strong className="font-semibold text-gray-700">{selectedFile.name}</strong>
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AdminChangeLogo;