import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/UI/Loading";

const About = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (remove this if you don't need it)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800">
      {/* Hero Section */}
      <div className="relative bg-linear-to-r from-purple-900/50 to-cyan-900/50 py-24 mb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">EchelonTech</span>
          </h1>
          <p className="text-xl text-gray-300">
            Elite Gaming Laptops for Elite Gamers
          </p>
        </div>
      </div>

      {/* Main Content - FULLY CENTERED */}
      <div className="flex justify-center">
        <div className="w-full max-w-6xl px-4">
          {/* Our Story Section */}
          <div className="mb-24">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
                Our Story
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded in 2026,{" "}
                <span className="text-purple-400 font-semibold">
                  EchelonTech
                </span>{" "}
                was born from a passion for gaming and a vision to provide elite
                gaming laptops to gamers who demand the best. We understand that
                gaming is not just a hobby—it's a lifestyle, a competitive
                arena, and for many, a career.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Our mission is to bridge the gap between cutting-edge technology
                and gamers by curating the finest collection of high-performance
                gaming laptops. Every laptop in our collection is hand-picked
                for its power, durability, and ability to deliver an
                unparalleled gaming experience.
              </p>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-5"></div>

          {/* Our Mission & Vision Section */}
          <div className="mb-24">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-5xl mb-4 text-center">🎯</div>
                <h3 className="text-2xl font-bold text-white mb-3 text-center">
                  Our Mission
                </h3>
                <p className="text-gray-300 leading-relaxed text-center">
                  To empower gamers with elite gaming technology that enhances
                  performance, delivers reliability, and provides the
                  competitive edge needed to dominate any game.
                </p>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="text-5xl mb-4 text-center">👁️</div>
                <h3 className="text-2xl font-bold text-white mb-3 text-center">
                  Our Vision
                </h3>
                <p className="text-gray-300 leading-relaxed text-center">
                  To become the world's most trusted destination for elite
                  gaming laptops, where every gamer can find their perfect
                  weapon of choice.
                </p>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div className="h-5"></div>

          {/* Why Choose Us Section - FULLY CENTERED */}
          <div className="mb-24">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                Why Choose EchelonTech?
              </h2>
              <div className="flex flex-col items-center justify-center">
                <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">⚡</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        Premium Quality
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Only the best gaming laptops from top brands
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">🚀</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        Fast Shipping
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Quick delivery to get you gaming ASAP
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">🛡️</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        Warranty Support
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Comprehensive warranty on all products
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">💬</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        24/7 Support
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Dedicated team to assist you anytime
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">💰</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        Best Prices
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Competitive pricing on all gaming laptops
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="text-purple-400 text-3xl">🎮</div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">
                        Gaming Focused
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Curated specifically for gamers by gamers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Our Values Section - WITH HOVER */}
          <div className="mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Our Core Values
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-xl hover:scale-105 transition-all duration-300">
                <div className="text-3xl mb-2">💎</div>
                <h4 className="text-white font-semibold">Integrity</h4>
              </div>
              <div className="text-center p-6 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-xl hover:scale-105 transition-all duration-300">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="text-white font-semibold">Excellence</h4>
              </div>
              <div className="text-center p-6 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-xl hover:scale-105 transition-all duration-300">
                <div className="text-3xl mb-2">🤝</div>
                <h4 className="text-white font-semibold">Community</h4>
              </div>
              <div className="text-center p-6 bg-linear-to-br from-purple-600/20 to-cyan-600/20 rounded-xl hover:scale-105 transition-all duration-300">
                <div className="text-3xl mb-2">🚀</div>
                <h4 className="text-white font-semibold">Innovation</h4>
              </div>
            </div>
          </div>

          {/* Spacer between Core Values and CTA  */}
          <div className="h-5"></div>

          {/* Call to Action Section - WITH CENTERED BUTTONS */}
          <div className="mb-20">
            <div className="text-center bg-linear-to-r from-purple-600/20 to-cyan-600/20 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
                Ready to Level Up Your Gaming?
              </h2>
              <p className="text-gray-300 mb-8 text-center">
                Join the EchelonTech community and experience gaming at its
                finest.
              </p>
              <div className="flex gap-6 justify-center items-center flex-wrap">
                <Link to="/marketplace">
                  <button className="px-8 py-3 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 cursor-pointer min-w-40">
                    Shop Now →
                  </button>
                </Link>
                <Link to="/contact">
                  <button className="px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer min-w-40">
                    Contact Us →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
