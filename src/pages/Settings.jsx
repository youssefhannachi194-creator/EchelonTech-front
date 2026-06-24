import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Bell,
  Shield,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";

const Settings = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [formData, setFormData] = useState({
    name: "Gamer User",
    email: "gamer@echelontech.com",
    phone: "+216 25 444 111",
    location: "Tunis, Tunisia",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    orderUpdates: true,
    promotionalEmails: false,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    console.log("Profile updated:", formData);
    alert("Profile updated successfully!");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    console.log("Password changed");
    alert("Password changed successfully!");
    setFormData({
      ...formData,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleNotificationSubmit = (e) => {
    e.preventDefault();
    console.log("Notification settings saved:", notifications);
    alert("Notification settings saved!");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 to-gray-800 pt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
            Settings
          </h1>
          <p className="text-gray-400">Manage your account preferences</p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <div className="flex flex-wrap justify-center gap-2 mb-8 border-b border-gray-700 pb-4">
              <button
                onClick={() => setActiveTab("profile")}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === "profile"
                    ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <User className="w-4 h-4 inline mr-2" />
                Profile
              </button>
              <button
                onClick={() => setActiveTab("password")}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === "password"
                    ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </button>
              <button
                onClick={() => setActiveTab("notifications")}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === "notifications"
                    ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <Bell className="w-4 h-4 inline mr-2" />
                Notifications
              </button>
              <button
                onClick={() => setActiveTab("privacy")}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                  activeTab === "privacy"
                    ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <Shield className="w-4 h-4 inline mr-2" />
                Privacy
              </button>
            </div>

            {activeTab === "profile" && (
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Profile Information
                </h2>
                <form
                  onSubmit={handleProfileSubmit}
                  className="space-y-6 max-w-md mx-auto"
                >
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Full Name
                    </label>
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Email Address
                    </label>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Phone Number
                    </label>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Location
                    </label>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 justify-center pt-4">
                    <Link to="/profile">
                      <button
                        type="button"
                        className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-all duration-300 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </Link>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "password" && (
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Change Password
                </h2>
                <form
                  onSubmit={handlePasswordSubmit}
                  className="space-y-6 max-w-md mx-auto"
                >
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Current Password
                    </label>
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        required
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                        placeholder="Enter current password"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      New Password
                    </label>
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        required
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                        placeholder="Enter new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-500 hover:text-purple-400 transition-colors cursor-pointer shrink-0"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold text-center">
                      Confirm New Password
                    </label>
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-purple-400 shrink-0" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="flex-1 px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-all duration-300"
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <div className="flex justify-center pt-4">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Notification Preferences
                </h2>
                <form
                  onSubmit={handleNotificationSubmit}
                  className="space-y-6 max-w-md mx-auto"
                >
                  <div className="flex items-center justify-between py-3 border-b border-gray-700">
                    <div>
                      <h3 className="text-white font-semibold">
                        Email Notifications
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Receive email updates about your account
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={notifications.emailNotifications}
                        onChange={handleNotificationChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-700">
                    <div>
                      <h3 className="text-white font-semibold">
                        Order Updates
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Get notified about your order status
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="orderUpdates"
                        checked={notifications.orderUpdates}
                        onChange={handleNotificationChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-700">
                    <div>
                      <h3 className="text-white font-semibold">
                        Promotional Emails
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Receive offers and new product announcements
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="promotionalEmails"
                        checked={notifications.promotionalEmails}
                        onChange={handleNotificationChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>

                  <div className="flex justify-center pt-4">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-linear-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white transition-all duration-300 flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === "privacy" && (
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Privacy & Security
                </h2>
                <div className="space-y-6 max-w-md mx-auto">
                  <div className="py-3 border-b border-gray-700 text-center">
                    <h3 className="text-white font-semibold mb-2">
                      Data Protection
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Your personal data is encrypted and stored securely. We
                      never share your information with third parties.
                    </p>
                    <button className="text-purple-400 hover:text-purple-300 text-sm transition-colors cursor-pointer">
                      Learn more about our privacy policy →
                    </button>
                  </div>

                  <div className="py-3 border-b border-gray-700 text-center">
                    <h3 className="text-white font-semibold mb-2">
                      Two-Factor Authentication
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Add an extra layer of security to your account by enabling
                      two-factor authentication.
                    </p>
                    <button className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600 rounded-lg text-purple-400 hover:text-white transition-all duration-300 text-sm cursor-pointer">
                      Enable 2FA
                    </button>
                  </div>

                  <div className="py-3 text-center">
                    <h3 className="text-white font-semibold mb-2">
                      Account Deletion
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">
                      Once you delete your account, there is no going back.
                      Please be certain.
                    </p>
                    <button className="px-4 py-2 bg-red-600/20 hover:bg-red-600 rounded-lg text-red-400 hover:text-white transition-all duration-300 text-sm cursor-pointer">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <Link to="/profile">
                <button className="text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer">
                  ← Back to Profile
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
