import React from "react";
import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 bg-linear-to-br from-gray-900 to-gray-800 border-t border-purple-500/20">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              <span className="gradient-text">EchelonTech</span>
            </h2>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Elite Gaming Laptops for Elite Gamers. Experience the pinnacle of
              gaming technology with our premium selection of high-end gaming
              laptops.
            </p>
            {/* Social Icons */}
            <div className="flex gap-8">
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <FaTwitter className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <FaEnvelope className="w-6 h-6" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                <FaPhone className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Marketplace
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Returns Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Warranty
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-5 h-5 text-purple-400 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-gray-400 text-sm">
                    123 Gaming Street, Techno Park
                  </span>
                  <span className="text-gray-400 text-sm">Tunis, Tunisia</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="w-5 h-5 text-purple-400" />
                <div className="flex flex-col">
                  <span className="text-gray-400">+216 97 444 111</span>
                  <span className="text-gray-400">+216 25 444 111</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">support@echelontech.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-500/20 my-8"></div>

        {/* Bottom Bar - Centered */}
        <div className="flex justify-center items-center">
          <p className="text-gray-500 text-sm text-center">
            © 2026 EchelonTech. All rights reserved. | Built for elite gamers
            worldwide
          </p>
        </div>

        {/* Back to Top Button - Centered below */}
        <div className="flex justify-center items-center mt-6">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 bg-purple-600/20 hover:bg-purple-600 rounded-lg transition-all duration-300 hover:scale-105"
          >
            <FaArrowUp className="w-4 h-4 text-purple-400 group-hover:text-white transition-colors" />
            <span className="text-sm text-purple-400 group-hover:text-white transition-colors">
              Back to Top
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
