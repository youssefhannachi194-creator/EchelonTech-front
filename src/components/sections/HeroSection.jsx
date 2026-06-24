import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  const laptopImages = [
    {
      id: 1,
      url: "https://dlcdnwebimgs.asus.com/files/media/202605/2ef4a9a0-3620-4681-86d4-bd8399e6cfc6/v1/images/005526d15845e323e79215b485da1b76_performance-kv-laptop-p-2000.webp",
      name: "ASUS TUF Gaming 16",
      specs: "Intel® Core™ i7 Processor 14650HX •  RTX™ 5070",
    },
    {
      id: 2,
      url: "https://dlcdnwebimgs.asus.com/files/media/202602/99258d20-02c3-4bd0-a9f4-7a0d5e097134/v1/images/large/2x/performance1.webp",
      name: "ASUS TUF Gaming F16",
      specs: "Intel® Core™ Ultra 9 290HX Plus • RTX™ 5070",
    },
    {
      id: 3,
      url: "https://static.gigabyte.com/StaticFile/Image/Global/00c1e319c46b3ce49513be12f5fc3b26/Product/48073/webp/400",
      name: "GIGABYTE GAMING A16 GA6EH",
      specs: "Intel® Core™ Ultra 9 185H • RTX™ 5070",
    },
    {
      id: 4,
      url: "https://static.gigabyte.com/StaticFile/Image/Global/5014fe6be5688a3a12344415c56c12be/Product/47999/webp/400",
      name: "GIGABYTE EAGLE GL6J",
      specs: "AMD Ryzen™ 5 7533HS • RTX™ 4050",
    },
    {
      id: 5,
      url: "https://p3-ofp.static.pub//fes/cms/2025/10/12/1do9mj5kljszet4y9jf0kkmcxssd6p564917.png?width=584&height=584",
      name: "LENOVO Legion Pro 7i Gen 10",
      specs: "Intel® Core™ Ultra 9 275HX Processor • RTX™ 5070 Ti",
    },
    {
      id: 6,
      url: "https://p3-ofp.static.pub//fes/cms/2025/10/12/1do9mj5kljszet4y9jf0kkmcxssd6p564917.png?width=584&height=584",
      name: "LENOVO Legion 9i Gen 10",
      specs: "Intel® Core™ Ultra 9 275HX Processor • RTX™ 5080",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % laptopImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [laptopImages.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % laptopImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + laptopImages.length) % laptopImages.length,
    );
  };

  const handleShopNowClick = () => {
    navigate("/marketplace");
  };

  return (
    <div className="relative z-10 container mx-auto px-4 pt-12 pb-0">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="gradient-text">EchelonTech</span>
        </h1>
        <p className="text-xl text-gray-300 mb-6">
          Elite Gaming Laptops for Elite Gamers
        </p>

        {/* Carousel Section */}
        <div style={{ maxWidth: "896px", margin: "20px auto 0 auto" }}>
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm p-6">
            <div className="relative h-64 md:h-80">
              {laptopImages.map((laptop, index) => (
                <div
                  key={laptop.id}
                  className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                    index === currentIndex
                      ? "opacity-100 translate-x-0"
                      : index < currentIndex
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                  }`}
                >
                  <img
                    src={laptop.url}
                    alt={laptop.name}
                    className="w-full h-64 md:h-80 object-contain rounded-xl"
                  />
                  <div className="absolute bottom-4 left-0 right-0 text-center bg-black/60 backdrop-blur-sm py-2 mx-4 rounded-lg">
                    <p className="font-semibold text-white">{laptop.name}</p>
                    <p className="text-sm text-purple-300">{laptop.specs}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-purple-600 text-white p-2 rounded-full transition-colors"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-purple-600 text-white p-2 rounded-full transition-colors"
            >
              →
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-4">
              {laptopImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? "bg-purple-500 w-4" : "bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="h-5"></div>
        </div>

        {/* Shop Now Button */}
        <button
          onClick={handleShopNowClick}
          className="px-8 py-3 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 cursor-pointer min-w-40"
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            Shop Now
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </span>
          <div className="absolute inset-0 bg-linear-to-r from-purple-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
