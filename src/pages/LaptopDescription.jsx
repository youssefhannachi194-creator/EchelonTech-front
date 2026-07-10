import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getLaptopById } from "../JS/Actions/laptopActions";
import Loading from "../components/UI/Loading";
import EditLaptop from "../components/UI/EditLaptop";
import DeleteLaptop from "../components/UI/DeleteLaptop";
import CartModal from "../components/UI/CartModal";

const LaptopDescription = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [showCartModal, setShowCartModal] = useState(false);
  const laptop = useSelector((state) => state.laptopReducer?.laptop);
  const load = useSelector((state) => state.laptopReducer?.load || false);
  const error = useSelector((state) => state.laptopReducer?.errors || null);

  useEffect(() => {
    if (id) {
      dispatch(getLaptopById(id));
    }
  }, [dispatch, id]);

  const formattedPrice =
    laptop?.price !== undefined && laptop?.price !== null
      ? laptop.price.toLocaleString(undefined, {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: false,
        })
      : "0.000";

  const handleAddToCart = (laptop) => {
    console.log("Added to cart:", laptop);
    setShowCartModal(false);
    alert(`${laptop.make} ${laptop.model} added to cart!`);
  };

  if (load) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl max-w-md">
          <p className="text-red-500 text-lg mb-4">⚠️ Error: {error}</p>
          <button
            onClick={() => dispatch(getLaptopById(id))}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-all duration-300"
          >
            Try Again
          </button>
          <Link to="/marketplace">
            <button className="ml-4 px-6 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-white transition-all duration-300">
              Back to Marketplace
            </button>
          </Link>
        </div>
      </div>
    );
  }

  if (!laptop) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Laptop not found</p>
          <p className="text-gray-500 text-sm">ID: {id}</p>
          <Link to="/marketplace">
            <button className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-all duration-300">
              Back to Marketplace
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <Link to="/marketplace">
          <button className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors duration-300 mb-8">
            ← Back to Marketplace
          </button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6">
            <img
              src={laptop.image}
              alt={`${laptop.make} ${laptop.model}`}
              className="w-full h-auto object-contain rounded-xl"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x300?text=No+Image";
              }}
            />

            <div className="flex gap-3 mt-6 justify-center">
              <EditLaptop laptop={laptop} />
              <DeleteLaptop
                laptopId={laptop._id}
                laptopName={`${laptop.make} ${laptop.model}`}
              />
            </div>
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {laptop.make} {laptop.model}
            </h1>
            <p className="text-purple-400 text-lg mb-4">{laptop.color}</p>
            <div className="mb-6">
              <span className="text-3xl md:text-4xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {formattedPrice} TND
              </span>
            </div>
            <div className="mb-6">
              <span className="text-gray-400">Year: </span>
              <span className="text-white font-semibold">{laptop.year}</span>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-3">
                Description
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {laptop.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setShowCartModal(true)}
                className="flex-1 px-8 py-3 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Buy Now
              </button>
              <button
                onClick={() => setShowCartModal(true)}
                className="flex-1 px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">
                Specifications
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-700">
                  <span className="text-gray-400">Brand</span>
                  <span className="text-white">{laptop.make}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-700">
                  <span className="text-gray-400">Model</span>
                  <span className="text-white">{laptop.model}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-700">
                  <span className="text-gray-400">Year</span>
                  <span className="text-white">{laptop.year}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-700">
                  <span className="text-gray-400">Color</span>
                  <span className="text-white">{laptop.color}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-700">
                  <span className="text-gray-400">Price</span>
                  <span className="text-cyan-400 font-semibold">
                    {formattedPrice} TND
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCartModal && (
        <CartModal
          laptop={laptop}
          onClose={() => setShowCartModal(false)}
          onConfirm={handleAddToCart}
        />
      )}
    </div>
  );
};

export default LaptopDescription;
