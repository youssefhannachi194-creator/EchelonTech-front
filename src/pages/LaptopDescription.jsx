import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { getLaptopById } from "../JS/Actions/laptopActions";
import Loading from "../components/UI/Loading";

const LaptopDescription = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const laptop = useSelector((state) => state.laptopReducer?.laptop || null);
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
          <Link to="/marketplace">
            <button className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-all duration-300">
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
              <Link to={`/checkout/${laptop._id}`} className="flex-1">
                <button className="w-full px-8 py-3 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105">
                  Buy Now
                </button>
              </Link>
              <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105">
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
    </div>
  );
};

export default LaptopDescription;
