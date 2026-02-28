"use client";
import React, { useEffect, useState, useCallback } from "react";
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
  AlertCircle,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Modal, message as antMessage } from "antd";
import axios from "axios";

export default function ProfilePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDashboardLoading, setIsDashboardLoading] = useState(false);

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
  const [quotesLoading, setQuotesLoading] = useState(false);

  // Helper function to get token safely
  const getToken = useCallback(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  }, []);

  // Helper function to get user from localStorage safely
  const getStoredUser = useCallback(() => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch (e) {
          console.error("Error parsing user from localStorage:", e);
          return null;
        }
      }
    }
    return null;
  }, []);

  // Handle unauthorized (401) response
  const handleUnauthorized = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    antMessage.error("Session expired. Please login again.");
    router.push("/login");
  }, [router]);

  // Fetch user and set initial editFormData
  useEffect(() => {
    const initializeUser = () => {
      const token = getToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        router.push("/login");
        setIsLoading(false);
        return;
      }

      // Validate user object has required fields
      if (!storedUser.user_id) {
        console.error("Invalid user data in localStorage");
        handleUnauthorized();
        return;
      }

      // Map backend user data to UI structure
      const mappedUser = {
        name: storedUser.user_name || "User",
        email: storedUser.user_email || "",
        avatar: storedUser.avatar || "",
        account: {
          phone: storedUser.phone || "Not set",
          address: storedUser.address || "Not set",
          country: storedUser.country || "",
          city: storedUser.city || "",
          company: storedUser.company || "",
          tier: "Standard",
          memberSince: storedUser.created_at
            ? storedUser.created_at.split(" ")[0]
            : "Unknown",
        },
      };

      setUser(mappedUser);
      setEditFormData({
        name: mappedUser.name,
        email: mappedUser.email,
        phone: mappedUser.account.phone,
        address: mappedUser.account.address,
        country: mappedUser.account.country,
        city: mappedUser.account.city,
        company: mappedUser.account.company,
      });

      setIsLoading(false);
    };

    initializeUser();
  }, [router, getToken, getStoredUser, handleUnauthorized]);

  // Fetch quotes
  const fetchQuotes = useCallback(async () => {
    const token = getToken();
    if (!token) return;

    setQuotesLoading(true);

    try {
      const response = await fetch(
        "https://camp-coding.site/coatech/user/qoutes/list.php",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Map backend quotes to UI structure
      const mappedQuotes = (data?.data || []).map((q) => ({
        id: q.qoute_id,
        title: q.company_name || q.city || "Quote",
        date: q.created_at ? q.created_at.split(" ")[0] : "",
        amount: q.products
          ? q.products.reduce((sum, p) => sum + (p.product_quantity || 0), 0) +
            " kg"
          : "-",
        status: q.qoute_status || "-",
        products: q.products || [],
        details: q,
      }));

      setQuotes(mappedQuotes);
    } catch (err) {
      console.error("Error fetching quotes:", err);
      antMessage.error("Failed to load quotes");
    } finally {
      setQuotesLoading(false);
    }
  }, [getToken, handleUnauthorized]);

  useEffect(() => {
    if (!isLoading && user) {
      fetchQuotes();
    }
  }, [isLoading, user, fetchQuotes]);

  // Generate Magic Link and open Dashboard
  const handleDashboardClick = async () => {
    const token = getToken();
    const storedUser = getStoredUser();
    const user_id = storedUser?.user_id;

    if (!token || !user_id) {
      antMessage.error("Authentication required. Please login again.");
      router.push("/login");
      return;
    }

    setIsDashboardLoading(true);

    try {
      const response = await axios.post(
        "https://camp-coding.site/coatech/user/user/generate_magic_link.php",
        JSON.stringify({ user_id: String(user_id) })
      );

      if (response.status === 401) {
        // handleUnauthorized();
        return;
      }

      const data = await response.data;

      if (response.status === 200 && data?.magic_link) {
        // Open the magic link in a new tab
        window.open(data.magic_link, "_blank");

        // Optional: Show success message with expiration info
        const expiresIn = data.expires_in || 600;
        const minutes = Math.floor(expiresIn / 60);
        antMessage.success(
          `Dashboard link generated! Valid for ${minutes} minutes.`
        );
      } else {
        throw new Error(data?.message || "Failed to generate dashboard link");
      }
    } catch (err) {
      console.error("Error generating magic link:", err);
      antMessage.error(
        err.message || "Failed to open dashboard. Please try again."
      );
    } finally {
      setIsDashboardLoading(false);
    }
  };

  // When opening the edit modal, set editFormData to current user values
  const openEditModal = () => {
    if (user) {
      setEditFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.account?.phone || "",
        address: user.account?.address || "",
        country: user.account?.country || "",
        city: user.account?.city || "",
        company: user.account?.company || "",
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
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        antMessage.error("Please select a valid image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        antMessage.error("Image size should be less than 5MB");
        return;
      }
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

    if (!editFormData.name || !editFormData.name.trim()) {
      errors.name = "Name is required";
    } else if (editFormData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    if (!editFormData.email || !editFormData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(editFormData.email)) {
      errors.email = "Invalid email format";
    }

    if (!editFormData.phone || !editFormData.phone.trim()) {
      errors.phone = "Phone is required";
    }

    if (!editFormData.address || !editFormData.address.trim()) {
      errors.address = "Address is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProfile = async () => {
    if (!editFormData) return;
    if (!validateEditForm()) return;

    const token = getToken();
    if (!token) {
      antMessage.error("Authentication required. Please login again.");
      router.push("/login");
      return;
    }

    const backendUser = getStoredUser();
    const user_id = backendUser?.user_id;

    if (!user_id) {
      antMessage.error("User ID not found. Please login again.");
      handleUnauthorized();
      return;
    }

    setIsSaving(true);

    // Prepare payload
    const payload = {
      user_id: String(user_id),
      name: editFormData.name.trim(),
      phone: editFormData.phone.trim(),
      address: editFormData.address.trim(),
      country: editFormData.country?.trim() || "",
      city: editFormData.city?.trim() || "",
      company: editFormData.company?.trim() || "",
    };

    try {
      const response = await fetch(
        "https://camp-coding.site/coatech/user/user/update.php",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      // Handle 401 Unauthorized
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await response.json();

      if (response.ok && data?.message?.toLowerCase().includes("success")) {
        // Update localStorage with new user data
        const updatedBackendUser = {
          ...backendUser,
          user_name: editFormData.name.trim(),
          phone: editFormData.phone.trim(),
          address: editFormData.address.trim(),
          country: editFormData.country?.trim() || backendUser.country || "",
          city: editFormData.city?.trim() || backendUser.city || "",
          company: editFormData.company?.trim() || backendUser.company || "",
        };

        localStorage.setItem("user", JSON.stringify(updatedBackendUser));

        // Update user state
        setUser((prev) => ({
          ...prev,
          name: editFormData.name.trim(),
          avatar: avatarPreview || prev.avatar,
          account: {
            ...prev.account,
            phone: editFormData.phone.trim(),
            address: editFormData.address.trim(),
            country:
              editFormData.country?.trim() || prev.account?.country || "",
            city: editFormData.city?.trim() || prev.account?.city || "",
            company:
              editFormData.company?.trim() || prev.account?.company || "",
          },
        }));

        // Close modal and reset form
        setIsEditModalOpen(false);
        setNewAvatar(null);
        setAvatarPreview(null);
        setFormErrors({});

        antMessage.success("Profile updated successfully!");
      } else {
        antMessage.error(data?.message || "Failed to update profile.");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      antMessage.error("Error updating profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      setEditFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.account?.phone || "",
        address: user.account?.address || "",
        country: user.account?.country || "",
        city: user.account?.city || "",
        company: user.account?.company || "",
      });
    } else {
      setEditFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        country: "",
        city: "",
        company: "",
      });
    }
    setNewAvatar(null);
    setAvatarPreview(null);
    setFormErrors({});
    setIsEditModalOpen(false);
  };

  // Logout handler
  const handleLogout = () => {
    Modal.confirm({
      title: "Logout",
      content: "Are you sure you want to logout?",
      okText: "Yes, Logout",
      cancelText: "Cancel",
      okButtonProps: {
        danger: true,
      },
      onOk: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
        antMessage.success("Logged out successfully");
        router.push("/login");
      },
    });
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

  // Get status color class
  const getStatusClass = (status) => {
    const statusLower = status?.toLowerCase();
    if (statusLower === "accepted" || statusLower === "approved") {
      return "bg-green-100 text-green-700";
    }
    if (statusLower === "pending" || statusLower === "opened") {
      return "bg-yellow-100 text-yellow-700";
    }
    if (statusLower === "rejected" || statusLower === "declined") {
      return "bg-red-100 text-red-700";
    }
    return "bg-gray-100 text-gray-700";
  };

  if (isLoading) {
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
            Please wait while we load your profile.
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
        <div className="flex flex-col items-center gap-6">
          <AlertCircle className="h-16 w-16 text-red-400" />
          <div className="text-xl font-semibold text-red-500">
            Unable to load profile
          </div>
          <div className="text-gray-500">Please try logging in again.</div>
          <button
            onClick={() => router.push("/login")}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition-all duration-200"
          >
            Go to Login
          </button>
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
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt="Profile"
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                />
              ) : (
                <User className="w-20 h-20 text-gray-400" />
              )}
            </div>
            <button
              onClick={handleDashboardClick}
              disabled={isDashboardLoading}
              className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold shadow hover:from-red-600 hover:to-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isDashboardLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Opening...
                </>
              ) : (
                <>
                  <ExternalLink className="w-4 h-4" />
                  Dashboard
                </>
              )}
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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-red-400" />
              <h3 className="text-xl font-bold text-gray-800">Recent Quotes</h3>
            </div>
            <button
              onClick={fetchQuotes}
              disabled={quotesLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-sm transition-all duration-200 disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${quotesLoading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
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
                {quotesLoading ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-gray-400">
                      <div className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Loading quotes...
                      </div>
                    </td>
                  </tr>
                ) : quotes.length === 0 ? (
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
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(quote.status)}`}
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
        maskClosable={!isSaving}
        closable={!isSaving}
      >
        <div className="w-full bg-white/95 backdrop-blur-2xl">
          <div className="flex items-center justify-between p-8 pb-6">
            <h2 className="text-2xl font-bold text-gray-800">Edit Profile</h2>
          </div>

          <div className="px-8 pb-8 space-y-6">
            {/* Profile Image Upload */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center mb-4">
                {avatarPreview || user.avatar ? (
                  <Image
                    src={avatarPreview || user.avatar}
                    alt="Profile"
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <User className="w-16 h-16 text-gray-400" />
                )}
                <label className="absolute bottom-0 right-0 bg-red-500 text-white p-2 rounded-full cursor-pointer hover:bg-red-600 transition-colors">
                  <Camera className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                    disabled={isSaving}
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
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-name"
                  name="name"
                  type="text"
                  value={editFormData?.name || ""}
                  onChange={handleEditFormChange}
                  disabled={isSaving}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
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
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-email"
                  name="email"
                  type="email"
                  value={editFormData?.email || ""}
                  onChange={handleEditFormChange}
                  disabled={true}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-gray-100 text-gray-600 transition-all duration-200 cursor-not-allowed ${
                    formErrors.email ? "border-red-400" : "border-gray-200"
                  }`}
                  placeholder="Enter your email"
                />
                <p className="text-gray-400 text-xs mt-1">
                  Email cannot be changed
                </p>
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
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="edit-phone"
                  name="phone"
                  type="tel"
                  value={editFormData?.phone || ""}
                  onChange={handleEditFormChange}
                  disabled={isSaving}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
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

              <div>
                <label
                  htmlFor="edit-company"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Company
                </label>
                <input
                  id="edit-company"
                  name="company"
                  type="text"
                  value={editFormData?.company || ""}
                  onChange={handleEditFormChange}
                  disabled={isSaving}
                  className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border-gray-200 hover:border-red-200"
                  placeholder="Enter your company name"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="edit-address"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="edit-address"
                  name="address"
                  value={editFormData?.address || ""}
                  onChange={handleEditFormChange}
                  disabled={isSaving}
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 resize-none disabled:opacity-50 disabled:cursor-not-allowed ${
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
                disabled={isSaving}
                className="flex-1 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
              <button
                onClick={handleCancelEdit}
                disabled={isSaving}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(selectedQuote.status)}`}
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
