import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-linear-to-br from-gray-900 to-gray-800">
      <div className="text-center">
        {/* Spinner Animation */}
        <div className="relative w-24 h-24 mx-auto">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-4 border-purple-500/20"></div>

          {/* Spinning ring 1 - fast */}
          <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-cyan-500 border-b-transparent border-l-transparent animate-spin"></div>

          {/* Spinning ring 2 - slow (your animation) */}
          <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-purple-400 border-b-cyan-400 border-l-transparent animate-spin-slow"></div>

          {/* Inner dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Text with Gradient */}
        <h2 className="mt-6 text-2xl font-bold">
          <span className="gradient-text">EchelonTech</span>
        </h2>

        <p className="mt-2 text-gray-400 text-sm animate-pulse">
          Loading elite gaming laptops...
        </p>
      </div>
    </div>
  );
};

export default Loading;
