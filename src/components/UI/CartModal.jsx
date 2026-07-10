import React from "react";
import { X, ShoppingCart } from "lucide-react";

const CartModal = ({ laptop, onClose, onConfirm }) => {
  if (!laptop) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-linear-to-br from-gray-900 to-gray-800 rounded-2xl w-100 max-w-[90%] shadow-2xl border border-purple-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-purple-500/20">
          <h2 className="text-lg font-bold text-white">Add to Cart</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-gray-300 text-center mb-5">
            Add{" "}
            <span className="text-white font-semibold">
              {laptop.make} {laptop.model}
            </span>{" "}
            to your cart?
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-medium transition-all duration-200 cursor-pointer text-sm"
            >
              No
            </button>
            <button
              onClick={() => onConfirm(laptop)}
              className="flex-1 py-2.5 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white font-medium transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
