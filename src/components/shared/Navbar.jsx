import { useState, useRef, useEffect } from "react";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  Search,
  LogIn,
  UserPlus,
  LogOut,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigationLinks = [
    { name: "Home", href: "/", active: true },
    { name: "Marketplace", href: "/marketplace" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsDropdownOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Now wrapped in Link to home */}
            <Link
              to="/"
              className="flex items-center space-x-2 cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-8 h-8 text-purple-500" />
              <span className="text-xl font-bold bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                EchelonTech
              </span>
            </Link>

            {/* Desktop Navigation - WITH SPACE BETWEEN LINKS */}
            <div className="hidden md:flex items-center">
              <div className="flex gap-10 lg:gap-14">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-gray-300 hover:text-white transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Right Section */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search..."
                  className="w-40 lg:w-48 px-3 py-1.5 text-sm rounded-lg bg-white/5 border border-purple-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                />
                <Search className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>

              <button className="relative p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                <ShoppingBag className="w-5 h-5 text-gray-300" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-purple-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white">
                  0
                </span>
              </button>

              {/* Avatar with hover and click */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="group flex items-center space-x-1 focus:outline-none p-1 rounded-full hover:bg-white/5 transition-all duration-200 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center group-hover:border-purple-500 group-hover:bg-purple-500/30 transition-all duration-200">
                    <User className="w-4 h-4 text-purple-400 group-hover:text-purple-300 transition-colors" />
                  </div>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#0f0f19] border border-purple-500/20 rounded-xl shadow-2xl overflow-hidden z-50 animate-fadeInUp">
                    {isLoggedIn ? (
                      <div>
                        <div className="px-4 py-3 border-b border-purple-500/20">
                          <p className="text-sm font-semibold text-white">
                            Gamer User
                          </p>
                          <p className="text-xs text-gray-400">
                            gamer@echelontech.com
                          </p>
                        </div>
                        <div className="py-2">
                          <Link
                            to="/profile"
                            className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <User className="w-4 h-4" />
                            <span>Profile</span>
                          </Link>
                          <Link
                            to="/settings"
                            className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            <span>Settings</span>
                          </Link>
                          <hr className="my-1 border-purple-500/20" />
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Log Out</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2">
                        <button
                          onClick={handleLogin}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <LogIn className="w-4 h-4" />
                          <span>Log In</span>
                        </button>
                        <Link
                          to="/register"
                          className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <UserPlus className="w-4 h-4" />
                          <span>Register</span>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-300 p-2 rounded-lg hover:bg-white/5 cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-64 bg-[#0f0f19] shadow-xl z-50 md:hidden p-6">
            <div className="flex flex-col space-y-4 mt-16">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-300 hover:text-white py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-purple-500/20" />
              {isLoggedIn ? (
                <>
                  <Link
                    to="/profile"
                    className="text-gray-300 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-red-400 hover:text-red-300 py-2 text-left cursor-pointer"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleLogin}
                    className="text-gray-300 hover:text-white py-2 text-left cursor-pointer"
                  >
                    Login
                  </button>
                  <Link
                    to="/register"
                    className="text-gray-300 hover:text-white py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}

      <div className="h-16"></div>
    </>
  );
}

export default Navbar;
