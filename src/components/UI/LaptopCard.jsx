import React, { useState } from "react";
import { Link } from "react-router-dom";
import CartModal from "./CartModal";

const LaptopCard = ({ laptop }) => {
  const [showModal, setShowModal] = useState(false);

  const formattedPrice =
    laptop?.price !== undefined && laptop?.price !== null
      ? laptop.price.toLocaleString(undefined, {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: false,
        })
      : "0.000";

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowModal(true);
  };

  const handleAddToCart = (laptop) => {
    console.log("Added to cart:", laptop);
    setShowModal(false);
    alert(`${laptop.make} ${laptop.model} added to cart!`);
  };

  return (
    <>
      <div className="group relative bg-linear-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col pt-4">
        {/* Image Container with Link */}
        <Link
          to={`/laptopdescription/${laptop._id}`}
          className="block overflow-hidden"
        >
          <div className="relative overflow-hidden h-48 sm:h-56 md:h-64 bg-gray-700">
            <img
              src={laptop.image}
              alt={`${laptop.make} ${laptop.model}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Price Badge */}
            <div className="absolute top-3 right-3 bg-linear-to-r from-purple-600 to-cyan-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              {formattedPrice} TND
            </div>
          </div>
        </Link>

        <div className="p-4 flex flex-col grow">
          <Link to={`/laptopdescription/${laptop._id}`}>
            <div className="text-center mb-4 cursor-pointer">
              <h3 className="text-lg md:text-xl font-bold text-white hover:text-purple-400 transition-colors duration-300">
                {laptop.make} {laptop.model}
              </h3>
            </div>
          </Link>

          <div className="flex gap-3 mt-auto">
            <Link to={`/laptopdescription/${laptop._id}`} className="flex-1">
              <button className="w-full px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition-all duration-300 text-sm hover:shadow-md active:scale-95 cursor-pointer">
                View Details
              </button>
            </Link>
            <button
              onClick={handleBuyNow}
              className="flex-1 px-4 py-2.5 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        </div>

        <div className="absolute inset-0 bg-linear-to-r from-purple-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>

      {/* Cart Modal  */}
      {showModal && (
        <CartModal
          laptop={laptop}
          onClose={() => setShowModal(false)}
          onConfirm={handleAddToCart}
        />
      )}
    </>
  );
};

export default LaptopCard;
