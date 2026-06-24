import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addLaptop } from "../../JS/Actions/laptopActions";
import { X, Plus } from "lucide-react";

const AddLaptop = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting form data:", formData);
    setLoading(true);
    try {
      const result = await dispatch(addLaptop(formData));
      console.log("Add result:", result);
      setIsModalOpen(false);
      // Reset form
      setFormData({
        make: "",
        model: "",
        color: "",
        year: "",
        price: "",
        description: "",
        image: "",
      });
      alert("Laptop added successfully!");
    } catch (error) {
      console.log("Submit error:", error);
      alert(
        "Error adding laptop: " +
          (error.response?.data?.errors?.[0]?.msg || error.message),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Add Button */}
      <div className="flex justify-start px-4 md:px-8 mb-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105 cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Add New Laptop
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-linear-to-br from-gray-900 to-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-purple-500/20">
            <div className="flex justify-between items-center p-6 border-b border-purple-500/20">
              <h2 className="text-2xl font-bold gradient-text">
                Add New Gaming Laptop
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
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
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                    className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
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
                  className="w-full px-4 py-2.5 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300 resize-none"
                  placeholder="Describe the laptop features, specifications, and why it's great for gaming..."
                />
              </div>

              <div className="flex gap-4 justify-end pt-4 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-all duration-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Adding..." : "Add Laptop"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddLaptop;
