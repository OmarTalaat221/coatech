"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    company: "",
    address: "",
    city: "",
    country: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (localStorage.getItem("token") || localStorage.getItem("user")) {
        router.push("/");
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }
  }, [router]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Handle phone change
  const handlePhoneChange = (value) => {
    setFormData((prev) => ({ ...prev, phone: value || "" }));
    setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const validate = () => {
    const errs = {};

    // Required fields
    if (!formData.name) errs.name = "Name is required.";
    if (!formData.email) errs.email = "Email is required.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email))
      errs.email = "Invalid email format.";
    if (!formData.phone) errs.phone = "Phone is required.";
    if (!formData.password) errs.password = "Password is required.";
    if (!formData.confirmPassword)
      errs.confirmPassword = "Please confirm your password.";
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    )
      errs.confirmPassword = "Passwords do not match.";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await fetch(
          "https://camp-coding.site/coatech/user/user/signup.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              password: formData.password,
              confirmPassword: formData.confirmPassword,
              company: formData.company,
              address: formData.address,
              city: formData.city,
              country: formData.country,
            }),
          }
        );

        const data = await response.json();

        if (response.ok) {
          Swal.fire({
            title: "Success",
            text: data?.message || "Sign up successful!",
            icon: "success",
            confirmButtonText: "OK",
            confirmButtonColor: "#000000",
          }).then((result) => {
            if (result.isConfirmed) {
              router.push("/login");
            }
          });
        } else {
          Swal.fire({
            title: "Error",
            text: data?.message || "Something went wrong!",
            icon: "error",
            confirmButtonText: "OK",
            confirmButtonColor: "#000000",
          });
        }
      } catch (error) {
        Swal.fire({
          title: "Network Error",
          text: error.message || "Could not connect to the server.",
          icon: "error",
          confirmButtonText: "OK",
          confirmButtonColor: "#000000",
        });
      }
    }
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
            Loading Signup...
          </div>
          <div className="text-gray-500">
            Please wait while we check your session.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 px-4 py-8">
      <div className="w-full max-w-6xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Left: Image/Illustration */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-red-100 via-pink-100 to-orange-100 p-8">
          <Image
            src="https://api.coatechcoatings.com/wp-content/uploads/2025/01/11.png"
            alt="Logo"
            width={180}
            height={180}
            className="object-contain mb-6"
          />
          <h2 className="text-2xl font-bold text-red-600 mb-2 text-center">
            Join Coatech
          </h2>
          <p className="text-gray-600 text-center">
            Create your account to access premium features and stay updated with
            the latest innovations.
          </p>
        </div>

        {/* Right: Form */}
        <div className="flex flex-col justify-center p-8 sm:p-10 max-h-[90vh] overflow-y-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Create Account
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Sign up to get started
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                  errors.name
                    ? "border-red-400"
                    : "border-gray-200 hover:border-red-200"
                }`}
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠</span>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                  errors.email
                    ? "border-red-400"
                    : "border-gray-200 hover:border-red-200"
                }`}
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠</span>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div
                className={`rounded-xl border-2 px-4 py-2 bg-white/80 transition-all duration-200 focus-within:ring-2 focus-within:ring-red-400 focus-within:border-red-400 ${
                  errors.phone
                    ? "border-red-400"
                    : "border-gray-200 hover:border-red-200"
                }`}
              >
                <PhoneInput
                  international
                  defaultCountry="EG"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="Enter phone number"
                  className="!w-full !border-0 !p-0 !shadow-none !outline-none phone-input-custom"
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠</span>
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Company */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Company Name
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 hover:border-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                />
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 hover:border-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                />
              </div>
            </div>

            {/* City & Country Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* City */}
              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 hover:border-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              {/* Country */}
              <div>
                <label
                  htmlFor="country"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 hover:border-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="Enter country"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                      errors.password
                        ? "border-red-400"
                        : "border-gray-200 hover:border-red-200"
                    }`}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-red-500 hover:text-red-600 focus:outline-none font-medium transition-colors duration-200"
                    onClick={() => setShowPassword((v) => !v)}
                    tabIndex={-1}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  className={`w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 bg-white/80 text-gray-900 transition-all duration-200 ${
                    errors.confirmPassword
                      ? "border-red-400"
                      : "border-gray-200 hover:border-red-200"
                  }`}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠</span>
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              Already have an account?
              <a
                href="/login"
                className="text-red-500 hover:text-red-600 font-medium ml-1 transition-colors duration-200"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Custom styles for PhoneInput */}
      <style jsx global>{`
        .phone-input-custom .PhoneInputInput {
          border: none !important;
          outline: none !important;
          background: transparent !important;
          padding: 8px 0 !important;
          font-size: 1rem !important;
          width: 100% !important;
        }

        .phone-input-custom .PhoneInputInput:focus {
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
        }

        .phone-input-custom .PhoneInputCountry {
          margin-right: 12px !important;
        }

        .phone-input-custom .PhoneInputCountrySelect {
          padding: 8px !important;
          border: none !important;
          background: transparent !important;
        }

        .phone-input-custom .PhoneInputCountryIcon {
          width: 24px !important;
          height: 18px !important;
        }
      `}</style>
    </div>
  );
}
