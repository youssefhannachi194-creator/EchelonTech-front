import React, { useState, useEffect } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaReddit,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import Loading from "../components/UI/Loading";

const Contact = () => {
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Simulate page load (remove this if you don't want loading)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 pt-20">
      <div className="text-center pt-16 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
          Contact Us
        </h1>
        <div className="flex justify-center">
          <p className="text-gray-300 text-lg max-w-2xl px-6 text-center">
            Have questions about our gaming laptops? We're here to help you find
            the perfect machine for your gaming needs.
          </p>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-12"></div>

      {/* Main Content - Fully Centered */}
      <div className="flex flex-col items-center justify-center px-6 md:px-10 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-7xl items-start">
          {/* Left Column */}
          <div className="space-y-10">
            {/* Contact Form */}
            <div className="glass-card p-8 md:p-10 w-full">
              <h2 className="text-2xl font-bold text-white mb-8 text-center">
                Send us a Message
              </h2>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center animate-fadeIn">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    placeholder="youssef hannachi"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    placeholder="youssef@gmail.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    placeholder="Product Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-semibold">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-5 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                    placeholder="Tell us about your gaming needs..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Spacer */}
            <div className="h-12"></div>

            {/* Social Links */}
            <div className="glass-card p-4">
              <h2 className="text-2xl font-bold text-white text-center mb-4">
                Follow Us
              </h2>
              <div className="flex gap-8 justify-center flex-wrap">
                <a
                  href="#"
                  className="flex flex-col items-center justify-center px-6 py-4 bg-gray-800/50 rounded-lg text-center hover:bg-purple-600/20 transition-all duration-300 group min-w-32"
                >
                  <FaReddit className="text-gray-400 text-2xl mx-auto group-hover:text-purple-400 transition-colors" />
                  <span className="text-gray-400 text-sm mt-2 block group-hover:text-purple-400">
                    Reddit
                  </span>
                </a>
                <a
                  href="#"
                  className="flex flex-col items-center justify-center px-6 py-4 bg-gray-800/50 rounded-lg text-center hover:bg-purple-600/20 transition-all duration-300 group min-w-32"
                >
                  <FaInstagram className="text-gray-400 text-2xl mx-auto group-hover:text-purple-400 transition-colors" />
                  <span className="text-gray-400 text-sm mt-2 block group-hover:text-purple-400">
                    Instagram
                  </span>
                </a>
                <a
                  href="#"
                  className="flex flex-col items-center justify-center px-6 py-4 bg-gray-800/50 rounded-lg text-center hover:bg-purple-600/20 transition-all duration-300 group min-w-32"
                >
                  <FaTwitter className="text-gray-400 text-2xl mx-auto group-hover:text-purple-400 transition-colors" />
                  <span className="text-gray-400 text-sm mt-2 block group-hover:text-purple-400">
                    Twitter
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-12 w-full">
            {/* Info Cards */}
            <div className="glass-card p-8 md:p-10">
              <h2 className="text-2xl font-bold text-white mb-8 text-center">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="p-3.5 bg-purple-600/20 rounded-lg">
                    <FaEnvelope className="text-purple-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email Us</h3>
                    <p className="text-gray-400">support@echelontech.com</p>
                    <p className="text-gray-400">sales@echelontech.com</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="p-3.5 bg-cyan-600/20 rounded-lg">
                    <FaPhone className="text-cyan-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Call Us</h3>
                    <p className="text-gray-400">+216 25 444 111</p>
                    <p className="text-gray-400">+216 97 444 111</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="p-3.5 bg-purple-600/20 rounded-lg">
                    <FaMapMarkerAlt className="text-purple-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Visit Us</h3>
                    <p className="text-gray-400">
                      123 Gaming Street, Techno Park
                    </p>
                    <p className="text-gray-400">Tunis, Tunisia</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                  <div className="p-3.5 bg-cyan-600/20 rounded-lg">
                    <FaClock className="text-cyan-400 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-400">Monday - Friday: 9AM - 8PM</p>
                    <p className="text-gray-400">Saturday: 10AM - 6PM</p>
                    <p className="text-gray-400">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Spacer */}
            <div className="h-14"></div>

            {/* Map Preview */}
            <div className="glass-card p-8 md:p-10">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                Our Location
              </h2>
              <div className="w-full h-96 bg-gray-800 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12770.098541245862!2d10.165189!3d36.81897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd33ac6b4b3f6b%3A0x4f4a5a8c8b5c5a8!2sTunis%2C%20Tunisia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Our Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
        {/* Spacer */}
        <div className="h-5"></div>
      </div>
    </div>
  );
};

export default Contact;
