import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateLaptop } from "../../JS/Actions/laptopActions";
import { Edit, X } from "lucide-react";

const EditLaptop = ({ laptop }) => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    make: "",
    model: "",
    color: "",
    year: "",
    price: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (laptop) {
      setFormData({
        make: laptop.make || "",
        model: laptop.model || "",
        color: laptop.color || "",
        year: laptop.year || "",
        price: laptop.price || "",
        description: laptop.description || "",
        image: laptop.image || "",
      });
    }
  }, [laptop]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await dispatch(updateLaptop(laptop._id, formData));
      setShowModal(false);
      alert("Laptop updated successfully!");
      window.location.reload();
    } catch (error) {
      alert("Error updating laptop: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-105 cursor-pointer"
      >
        <Edit className="w-4 h-4" />
        Edit
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-linear-to-br from-gray-900 to-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-blue-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b border-blue-500/20">
              <h2 className="text-2xl font-bold gradient-text">Edit Laptop</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Make / Brand *
                  </label>
                  <input
                    type="text"
                    name="make"
                    value={formData.make}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                    placeholder="e.g., ASUS, Razer, Lenovo"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Model *
                  </label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                    placeholder="e.g., ROG Zephyrus G14"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Color *
                  </label>
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                    placeholder="e.g., Black, Silver, White"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Year *
                  </label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    required
                    min="2020"
                    max="2030"
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                    placeholder="e.g., 2024"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-semibold">
                  Price (TND) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  step="0.001"
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                  placeholder="e.g., 1499.999"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-semibold">
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300"
                  placeholder="https://example.com/laptop-image.jpg"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-semibold">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-all duration-300 resize-none"
                  placeholder="Describe the laptop features, specifications..."
                />
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t border-blue-500/20">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-all duration-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg text-white font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? "Updating..." : "Update Laptop"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditLaptop;
