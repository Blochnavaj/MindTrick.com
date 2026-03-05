import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function WebsiteSetting() {

  const [loading, setLoading] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const [formData, setFormData] = useState({
    topbarText: "",
    phonePrimary: "",
    phoneSecondary: "",
    email: "",
    availability: "",
    consultationCTA: "",
    web3FormsAccessKey: "",
    socialLinks: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
    },
    whyChooseUs: [""],
  });

  // Fetch settings
  useEffect(() => {
    const fetchSettings = async () => {
      try {

        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/settings`
        );

        if (res.data) {
          setFormData({
            ...res.data,
            socialLinks: res.data.socialLinks || {},
            whyChooseUs: res.data.whyChooseUs || [""],
          });
        }

      } catch (error) {
        toast.error("Failed to load settings");
      }
    };

    fetchSettings();
  }, []);

  // Input change
  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name.startsWith("social_")) {

      const key = name.split("_")[1];

      setFormData({
        ...formData,
        socialLinks: {
          ...formData.socialLinks,
          [key]: value,
        },
      });

    } else {

      setFormData({
        ...formData,
        [name]: value,
      });

    }
  };

  // Why Choose Us change
  const handleWhyChange = (index, value) => {

    const updated = [...formData.whyChooseUs];
    updated[index] = value;

    setFormData({
      ...formData,
      whyChooseUs: updated,
    });

  };

  const addWhyField = () => {

    setFormData({
      ...formData,
      whyChooseUs: [...formData.whyChooseUs, ""],
    });

  };

  const removeWhyField = (index) => {

    const updated = formData.whyChooseUs.filter((_, i) => i !== index);

    setFormData({
      ...formData,
      whyChooseUs: updated,
    });

  };

  // Submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/settings/update`,
        formData
      );

      toast.success("Website settings updated successfully!");

    } catch (error) {

      toast.error("Failed to update settings");

    }

    setLoading(false);
  };

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-6 md:p-10">

        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Website Settings
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Topbar */}
          <div>
            <label className="font-semibold">Topbar Text</label>
            <input
              type="text"
              name="topbarText"
              value={formData.topbarText}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg px-4 py-3"
            />
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="font-semibold">Primary Phone</label>
              <input
                type="text"
                name="phonePrimary"
                value={formData.phonePrimary}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold">Secondary Phone</label>
              <input
                type="text"
                name="phoneSecondary"
                value={formData.phoneSecondary}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold">Availability</label>
              <input
                type="text"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                className="w-full mt-2 border rounded-lg px-4 py-3"
              />
            </div>

          </div>

          {/* CTA */}
          <div>
            <label className="font-semibold">
              Consultation CTA Text
            </label>

            <input
              type="text"
              name="consultationCTA"
              value={formData.consultationCTA}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg px-4 py-3"
            />
          </div>

          {/* Web3Forms API */}
          <div className="border rounded-xl p-6 bg-blue-50">

            <div className="flex justify-between items-center mb-4">

              <h3 className="text-lg font-semibold">
                Web3Forms API Key
              </h3>

              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
              >
                Create API Key
              </button>

            </div>

            <input
              type="text"
              name="web3FormsAccessKey"
              value={formData.web3FormsAccessKey || ""}
              onChange={handleChange}
              placeholder="Paste Web3Forms Access Key"
              className="w-full border rounded-lg px-4 py-3"
            />

          </div>

          {/* Social Links */}
          <div className="grid md:grid-cols-2 gap-6">

            {["facebook", "instagram", "linkedin", "youtube"].map((platform) => (

              <div key={platform}>
                <label className="font-semibold capitalize">
                  {platform} Link
                </label>

                <input
                  type="text"
                  name={`social_${platform}`}
                  value={formData.socialLinks?.[platform] || ""}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-lg px-4 py-3"
                />
              </div>

            ))}

          </div>

          {/* Why Choose Us */}
          <div>

            <label className="font-semibold">Why Choose Us</label>

            {formData.whyChooseUs?.map((item, index) => (

              <div key={index} className="flex gap-3 mt-3">

                <input
                  type="text"
                  value={item}
                  onChange={(e) =>
                    handleWhyChange(index, e.target.value)
                  }
                  className="flex-1 border rounded-lg px-4 py-3"
                />

                <button
                  type="button"
                  onClick={() => removeWhyField(index)}
                  className="bg-red-500 text-white px-4 rounded-lg"
                >
                  ✕
                </button>

              </div>

            ))}

            <button
              type="button"
              onClick={addWhyField}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg"
            >
              + Add Point
            </button>

          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white py-4 rounded-full font-semibold shadow-lg"
          >
            {loading ? "Updating..." : "Save Website Settings"}
          </button>

        </form>

      </div>

      {/* Web3Forms Guide Popup */}
      {showGuide && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl p-8 max-w-lg w-full">

            <h3 className="text-2xl font-bold mb-6">
              Create Web3Forms API Key
            </h3>

            <ol className="space-y-4 text-gray-700">

              <li>1️⃣ Go to https://web3forms.com</li>

              <li>2️⃣ Click "Get Access Key"</li>

              <li>3️⃣ Enter your email</li>

              <li>4️⃣ Check your inbox</li>

              <li>5️⃣ Copy the Access Key</li>

              <li>6️⃣ Paste it into the API field</li>

              <li>7️⃣ Click Save Website Settings</li>

            </ol>

            <div className="mt-6 flex justify-end">

              <button
                onClick={() => setShowGuide(false)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default WebsiteSetting;