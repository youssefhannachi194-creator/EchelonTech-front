import React from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingBag,
  Heart,
} from "lucide-react";

const Profile = () => {
  const user = {
    name: "Gamer User",
    email: "gamer@echelontech.com",
    phone: "+216 25 444 111",
    location: "Tunis, Tunisia",
    memberSince: "2026",
    orders: 5,
    wishlist: 3,
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-linear-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {user.name}
          </h1>
          <p className="text-gray-400">Member since {user.memberSince}</p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <div className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                Profile Information
              </h2>
              <div className="space-y-4 max-w-md mx-auto">
                <div className="flex items-center gap-4 pb-3 border-b border-gray-700">
                  <Mail className="w-5 h-5 text-purple-400 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pb-3 border-b border-gray-700">
                  <Phone className="w-5 h-5 text-purple-400 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white">{user.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pb-3 border-b border-gray-700">
                  <MapPin className="w-5 h-5 text-purple-400 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">{user.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-purple-400 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm">Member Since</p>
                    <p className="text-white">{user.memberSince}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="  text-center grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6 text-center">
                <ShoppingBag className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white">{user.orders}</p>
                <p className="text-gray-400">Total Orders</p>
              </div>
              <div className="glass-card p-6 text-center">
                <Heart className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white">{user.wishlist}</p>
                <p className="text-gray-400">Wishlist Items</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Link to="/marketplace">
                <button className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white transition-all duration-300 cursor-pointer">
                  Continue Shopping
                </button>
              </Link>
              <Link to="/settings">
                <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-all duration-300 cursor-pointer">
                  Settings
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
