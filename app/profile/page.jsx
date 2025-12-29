"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Heart,
  FileText,
  ShoppingCart,
  Star,
  Settings,
  User,
  X,
  Camera,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Modal, message as antMessage } from "antd";

export default function ProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Edit Profile Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState(null);
  const [newAvatar, setNewAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  // Quote Details Modal State
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);

  // Quotes
  const [quotes, setQuotes] = useState([]);

  // Fetch user and set initial editFormData
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!localStorage.getItem("token") || !localStorage.getItem("user")) {
        router.push("/login");
        setTimeout(() => {
          setIsLoading(false);
        }, 3000);
      } else {
        // Map backend user data to UI structure
        const backendUser = JSON.parse(localStorage.getItem("user"));
        const mappedUser = {
          name: backendUser.user_name || "User",
          email: backendUser.user_email || "",
          avatar: "", // fallback avatar
          account: {
            phone: backendUser.phone || "Not set",
            address: backendUser.address || "Not set",
            tier: "Standard", // or from backend if available
            memberSince: backendUser.created_at
              ? backendUser.created_at.split(" ")[0]
              : "Unknown",
          },
        };
        setUser(mappedUser);
        // Set editFormData with mappedUser values
        setEditFormData({
          name: mappedUser.name,
          email: mappedUser.email,
          phone: mappedUser.account.phone,
          address: mappedUser.account.address,
        });
        setTimeout(() => {
          setIsLoading(false);
        }, 3000);
      }
    }
  }, [router]);

  // Fetch quotes
  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("token")) {
      fetch("https://camp-coding.site/coatech/user/qoutes/list.php", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          // Map backend quotes to UI structure
          const mappedQuotes = (data?.data || []).map((q) => ({
            id: q.qoute_id,
            title: q.company_name || q.city || "Quote",
            date: q.created_at ? q.created_at.split(" ")[0] : "",
            amount: q.products
              ? q.products.reduce(
                  (sum, p) => sum + (p.product_quantity || 0),
                  0
                ) + " kg"
              : "-",
            status: q.qoute_status || "-",
            products: q.products || [],
            details: q, // keep full quote for modal
          }));
          setQuotes(mappedQuotes);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, []);

  // When opening the edit modal, set editFormData to current user values
  const openEditModal = () => {
    if (user) {
      setEditFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.account?.phone || "",
        address: user.account?.address || "",
      });
      setFormErrors({});
      setAvatarPreview(null);
      setNewAvatar(null);
      setIsEditModalOpen(true);
    }
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const validateEditForm = () => {
    const errors = {};
    if (!editFormData || typeof editFormData !== "object") {
      errors.name = "Name is required";
      errors.email = "Email is required";
      errors.phone = "Phone is required";
      errors.address = "Address is required";
      setFormErrors(errors);
      return false;
    }
    if (!editFormData.name || !editFormData.name.trim())
      errors.name = "Name is required";
    if (!editFormData.email || !editFormData.email.trim())
      errors.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(editFormData.email))
      errors.email = "Invalid email format";
    if (!editFormData.phone || !editFormData.phone.trim())
      errors.phone = "Phone is required";
    if (!editFormData.address || !editFormData.address.trim())
      errors.address = "Address is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProfile = async () => {
    if (!editFormData) return;
    if (validateEditForm()) {
      // Get user_id from backend user object in localStorage
      let backendUser = null;
      if (typeof window !== "undefined" && localStorage.getItem("user")) {
        backendUser = JSON.parse(localStorage.getItem("user"));
      }
      const user_id = backendUser?.user_id;
      if (!user_id) {
        antMessage.error("User ID not found.");
        return;
      }
      // Prepare payload (do not send email)
      const payload = {
        user_id: String(user_id),
        phone: editFormData.phone,
        country: editFormData.country || "",
        name: editFormData.name,
        address: editFormData.address,
      };
      try {
        const response = await fetch(
          "https://camp-coding.site/coatech/admin/users/update.php",
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
        const data = await response.json();
        if (response.ok && data?.message?.toLowerCase().includes("success")) {
          // Update user state locally
          setUser((prev) => ({
            ...prev,
            name: editFormData.name,
            avatar: avatarPreview || prev.avatar,
            account: {
              ...prev.account,
              phone: editFormData.phone,
              address: editFormData.address,
              country: editFormData.country || prev.account?.country || "",
            },
          }));
          setIsEditModalOpen(false);
          setNewAvatar(null);
          setAvatarPreview(null);
          const newUser = {
            ...user,
            name: editFormData.name,
            avatar: avatarPreview || user.avatar,
            account: {
              ...user.account,
              phone: editFormData.phone,
              address: editFormData.address,
              country: editFormData.country || user.account?.country || "",
            },
          };
          localStorage.setItem("user", JSON.stringify(newUser));
          setFormErrors({});
          antMessage.success("Profile updated successfully!");
        } else {
          antMessage.error(data?.message || "Failed to update profile.");
        }
      } catch (err) {
        antMessage.error("Error updating profile.");
      }
    }
  };

  const handleCancelEdit = () => {
    // Reset form to original values
    if (user) {
      setEditFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.account?.phone || "",
        address: user.account?.address || "",
      });
    } else {
      setEditFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
      });
    }
    setNewAvatar(null);
    setAvatarPreview(null);
    setFormErrors({});
    setIsEditModalOpen(false);
  };

  // Logout handler
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/login");
    }
  };

  // Open quote details modal
  const handleOpenQuoteModal = (quote) => {
    setSelectedQuote(quote);
    setIsQuoteModalOpen(true);
  };

  // Close quote details modal
  const handleCloseQuoteModal = () => {
    setSelectedQuote(null);
    setIsQuoteModalOpen(false);
  };

  // Helper to render parsed props as a pretty card
  function RenderParsedProps({ parsed, product_image }) {
    if (!parsed || typeof parsed !== "object") return null;
    return (
      <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 mb-2 flex flex-col gap-2 shadow-sm min-w-[220px]">
        {product_image && (
          <div className="flex justify-center mb-2">
            <img
              src={product_image}
              alt="Product"
              className="w-24 h-24 object-contain rounded-lg border border-pink-100 shadow"
            />
          </div>
        )}
        <div className="grid grid-cols-1 gap-1 text-sm">
          {Object.entries(parsed).map(([key, value]) => {
            if (key === "img") return null;
            if (
              key === "formData" &&
              typeof value === "object" &&
              value !== null
            ) {
              return (
                <div key={key} className="mt-2">
                  <div className="font-semibold text-pink-700 mb-1">
                    Form Data:
                  </div>
                  <div className="bg-white border border-pink-100 rounded-lg p-3 grid grid-cols-1 gap-1">
                    {Object.entries(value).map(([fkey, fval]) => (
                      <div key={fkey} className="flex items-center gap-2">
                        <span className="font-medium text-gray-700 w-28 capitalize">
                          {fkey.replace(/_/g, " ")}:
                        </span>
                        <span className="text-gray-900">{String(fval)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <div key={key} className="flex items-center gap-2">
                <span className="font-medium text-gray-700 w-28 capitalize">
                  {key.replace(/_/g, " ")}:
                </span>
                <span className="text-gray-900 break-all">{String(value)}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
        <div className="flex flex-col items-center gap-6">
          <svg
            className="animate-spin h-16 w-16 text-red-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <div className="text-xl font-semibold text-red-500">
            Loading Profile...
          </div>
          <div className="text-gray-500">
            Please wait while we check your session.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-100 via-pink-100 to-orange-100 px-0 py-0 relative overflow-x-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -bottom-40 -left-40 w-[32rem] h-[32rem] bg-gradient-to-tr from-orange-200 to-red-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto py-12 px-2 sm:px-6 lg:px-12 flex flex-col gap-10">
        {/* Profile Overview */}
        <div className="w-full flex flex-col md:flex-row items-center md:items-end gap-8 bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 p-8 md:p-12">
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <div className="w-40 h-40 rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center mb-4">
              <Image
                src={user.avatar}
                alt="Profile"
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>
            <button
              onClick={() =>
                window.open("https://dashboard.coatechcoatings.com")
              }
              className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Dashboard
            </button>
            <button
              onClick={openEditModal}
              className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-500 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="mt-3 px-6 py-2 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 text-white font-semibold shadow hover:from-gray-500 hover:to-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 flex items-center gap-2"
              type="button"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center md:items-start">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2 flex items-center gap-2 drop-shadow">
              <User className="w-7 h-7 text-red-400" /> {user.name}
            </h2>
            <p className="text-gray-500 mb-2 text-center md:text-left text-lg">
              {user.email}
            </p>
            <div className="flex flex-wrap gap-4 mt-2 justify-center md:justify-start">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                <Star className="w-4 h-4" /> {user.account.tier} Member
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-50 text-gray-600 text-xs font-semibold">
                Since {user.account.memberSince}
              </span>
            </div>
          </div>
        </div>

        {/* Account Settings Section */}
        <div className="w-full bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 p-8">
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-6 h-6 text-gray-400" />
            <h3 className="text-xl font-bold text-gray-800">Account Info</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Full Name</span>
              <span className="font-medium text-gray-800">{user.name}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Email</span>
              <span className="font-medium text-gray-800">{user.email}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Phone</span>
              <span className="font-medium text-gray-800">
                {user.account.phone}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Address</span>
              <span className="font-medium text-gray-800">
                {user.account.address}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Member Since</span>
              <span className="font-medium text-gray-800">
                {user.account.memberSince}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Tier</span>
              <span className="font-medium text-yellow-600">
                {user.account.tier}
              </span>
            </div>
          </div>
        </div>

        {/* Recent Quotes Section */}
        <div className="w-full bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 p-8">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-6 h-6 text-red-400" />
            <h3 className="text-xl font-bold text-gray-800">Recent Quotes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-gray-700">
              <thead>
                <tr className="bg-red-50">
                  <th className="py-3 px-4 font-semibold">Title</th>
                  <th className="py-3 px-4 font-semibold">Date</th>
                  <th className="py-3 px-4 font-semibold">Amount</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {quotes.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-gray-400">
                      No recent quotes found.
                    </td>
                  </tr>
                ) : (
                  quotes.map((quote) => (
                    <tr
                      key={quote.id}
                      className="hover:bg-red-50 transition-colors cursor-pointer"
                      onClick={() => handleOpenQuoteModal(quote)}
                      title="View quote details"
                    >
                      <td className="py-3 px-4 font-medium truncate max-w-xs">
                        {quote.title}
                      </td>
                      <td className="py-3 px-4">{quote.date}</td>
                      <td className="py-3 px-4">{quote.amount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            quote.status === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : quote.status === "Pending" ||
                                quote.status === "opened"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {quote.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal - Ant Design */}
      <Modal
        open={isEditModalOpen}
        onCancel={handleCancelEdit}
        footer={null}
        width={800}
        centered
        closeIcon={<X className="w-6 h-6 text-gray-500" />}
        bodyStyle={{
          maxHeight: "70vh",
          overflowY: "auto",
          padding: 0,
        }}
        className="custom-profile-modal"
      >
        <div className="w-full bg-white/95 backdrop-blur-2xl">
          <div className="flex items-center justify-between p-8 pb-6">
            <h2 className="text-2xl font-bold text-gray-800">Edit Profile</h2>
          </div>

          <div className="px-8 pb-8 space-y-6">
            {/* Profile Image Upload */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center mb-4">
                <Image
                  src={avatarPreview || user.avatar}
                  alt="Profile"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full"
                />
                <label className="absolute bottom-0 right-0 bg-red-500 text-white p-2 rounded-full cursor-pointer hover:bg-red-600 transition-colors">
                  <Camera className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-gray-500">
                Click the camera icon to change your profile picture
              </p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="edit-name"
                  name="name"
                  type="text"
                  value={editFormData?.name || ""}
                  onChange={handleEditFormChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                    formErrors.name
                      ? "border-red-400"
                      : "border-gray-200 hover:border-red-200"
                  }`}
                  placeholder="Enter your full name"
                />
                {formErrors.name && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="edit-email"
                  name="email"
                  type="email"
                  value={editFormData?.email || ""}
                  onChange={handleEditFormChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                    formErrors.email
                      ? "border-red-400"
                      : "border-gray-200 hover:border-red-200"
                  }`}
                  placeholder="Enter your email"
                />
                {formErrors.email && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {formErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="edit-phone"
                  name="phone"
                  type="tel"
                  value={editFormData?.phone || ""}
                  onChange={handleEditFormChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                    formErrors.phone
                      ? "border-red-400"
                      : "border-gray-200 hover:border-red-200"
                  }`}
                  placeholder="Enter your phone number"
                />
                {formErrors.phone && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {formErrors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-address"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Address
                </label>
                <textarea
                  id="edit-address"
                  name="address"
                  value={editFormData?.address || ""}
                  onChange={handleEditFormChange}
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 resize-none ${
                    formErrors.address
                      ? "border-red-400"
                      : "border-gray-200 hover:border-red-200"
                  }`}
                  placeholder="Enter your address"
                />
                {formErrors.address && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {formErrors.address}
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
              >
                Save Changes
              </button>
              <button
                onClick={handleCancelEdit}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Quote Details Modal - Ant Design */}
      <Modal
        open={isQuoteModalOpen}
        onCancel={handleCloseQuoteModal}
        footer={null}
        width={1200}
        centered
        closeIcon={<X className="w-6 h-6 text-gray-500" />}
        bodyStyle={{
          maxHeight: "70vh",
          overflowY: "auto",
          padding: 0,
        }}
        className="custom-quote-modal"
      >
        <div className="w-full bg-white/95 backdrop-blur-2xl">
          <div className="flex items-center justify-between p-8 pb-6">
            <h2 className="text-2xl font-bold text-gray-800">Quote Details</h2>
          </div>

          {selectedQuote && (
            <div className="px-8 pb-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-500 text-sm mb-1 block">
                    Title
                  </span>
                  <span className="font-medium text-gray-800">
                    {selectedQuote.title}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-sm mb-1 block">Date</span>
                  <span className="font-medium text-gray-800">
                    {selectedQuote.date}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-sm mb-1 block">
                    Amount
                  </span>
                  <span className="font-medium text-gray-800">
                    {selectedQuote.amount}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 text-sm mb-1 block">
                    Status
                  </span>
                  <span
                    className={`font-medium ${
                      selectedQuote.status === "Accepted"
                        ? "text-green-700"
                        : selectedQuote.status === "Pending" ||
                          selectedQuote.status === "opened"
                        ? "text-yellow-700"
                        : "text-red-700"
                    }`}
                  >
                    {selectedQuote.status}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-gray-500 text-sm mb-1 block">
                  Products
                </span>
                {selectedQuote.products && selectedQuote.products.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-gray-700 border">
                      <thead>
                        <tr className="bg-red-50">
                          <th className="py-2 px-3 font-semibold border">
                            Product Name
                          </th>
                          <th className="py-2 px-3 font-semibold border">
                            Quantity
                          </th>
                          <th className="py-2 px-3 font-semibold border">
                            Unit
                          </th>
                          <th className="py-2 px-3 font-semibold border">
                            Props
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedQuote.products.map((p, idx) => {
                          let parsedProps = null;
                          if (typeof p.props === "string") {
                            try {
                              parsedProps = JSON.parse(p.props);
                            } catch (e) {
                              parsedProps = null;
                            }
                          }
                          return (
                            <tr
                              key={idx}
                              className="hover:bg-red-50 transition-colors"
                            >
                              <td className="py-2 px-3 border">
                                {p.product_category && p.product_color
                                  ? `${p.product_category} - ${p.product_color}`
                                  : p.product_name || "-"}
                              </td>
                              <td className="py-2 px-3 border">
                                {p.product_quantity || "-"}
                              </td>
                              <td className="py-2 px-3 border">
                                {p.product_unit || p.type || "-"}
                              </td>
                              <td className="py-2 px-3 border">
                                {parsedProps ? (
                                  <RenderParsedProps
                                    parsed={parsedProps}
                                    product_image={p.product_image}
                                  />
                                ) : (
                                  <span className="text-gray-400">
                                    No props
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-gray-400">
                    No products found for this quote.
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-6 pt-4 border-t">
                <button
                  onClick={handleCloseQuoteModal}
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>

      <style jsx global>{`
        .custom-profile-modal .ant-modal-content,
        .custom-quote-modal .ant-modal-content {
          border-radius: 24px;
          overflow: hidden;
          padding: 0;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .custom-profile-modal .ant-modal-close,
        .custom-quote-modal .ant-modal-close {
          top: 24px;
          right: 24px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .custom-profile-modal .ant-modal-close:hover,
        .custom-quote-modal .ant-modal-close:hover {
          background: rgba(0, 0, 0, 0.1);
          transform: rotate(90deg);
        }

        .custom-profile-modal .ant-modal-close-x,
        .custom-quote-modal .ant-modal-close-x {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        /* Custom scrollbar */
        .ant-modal-body::-webkit-scrollbar {
          width: 8px;
        }

        .ant-modal-body::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }

        .ant-modal-body::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ef4444, #dc2626);
          border-radius: 10px;
        }

        .ant-modal-body::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #dc2626, #b91c1c);
        }

        /* Ensure body doesn't scroll when modal is open */
        .ant-modal-wrap {
          overflow-y: auto;
        }
      `}</style>
    </div>
  );
}
