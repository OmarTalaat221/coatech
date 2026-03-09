"use client";

import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Check,
  Palette,
  Shield,
  DollarSign,
  Users,
  ArrowRight,
  Send,
  Star,
  Award,
  Truck,
  Clock,
  Calendar,
  Mail,
  Phone,
  User,
  MapPin,
  Package,
  FileText,
  Weight,
  ChevronDown,
  UserCheck,
  AlertCircle,
  Layers,
  Lock,
  LogIn,
} from "lucide-react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { toast } from "react-toastify";
import { base_url } from "../../components/base_url/base_url";

// ═══════════════════════════════════════════════════════════════
// API Configuration
// ═══════════════════════════════════════════════════════════════

const API_ENDPOINTS = {
  COLOR_MATCH_REQUEST: `${base_url}user/color_match/add_request.php`,
};

// ═══════════════════════════════════════════════════════════════
// Constants
// ═══════════════════════════════════════════════════════════════
const FEATURES = [
  {
    icon: Palette,
    title: "Match Any Existing Color or Develop a New One",
    description:
      "Whether you need an exact match to an existing finish or want to create a unique custom color, we deliver precision.",
  },
  {
    icon: Shield,
    title: "Reliable, Industry-Compliant Formulations",
    description:
      "Our coatings are manufactured to meet strict performance standards for durability, weather resistance, and chemical resilience.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective & Scalable Solutions",
    description:
      "Competitive pricing, flexible payment terms, and bulk production capacity ensure cost savings without sacrificing quality.",
  },
  {
    icon: Users,
    title: "Hassle-Free, Manufacturer-Backed Process",
    description:
      "As a direct manufacturer, we handle everything—from formulation to production and delivery—ensuring consistency and efficiency.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Submit a Sample",
    description:
      "Fill out our quick online form, and we'll arrange a free pickup of your 1 lb sample or pretreated panel—at no cost to you.",
    icon: Send,
  },
  {
    number: "02",
    title: "Precision Color Matching & Quality Testing",
    description:
      "Our R&D team analyzes the sample to ensure an exact match with equal or superior quality.",
    icon: Award,
  },
  {
    number: "03",
    title: "Better Pricing, Direct Delivery",
    description:
      "Once approved, we'll offer a competitive price, maintain or improve quality, and ship directly to your warehouse—reducing costs and lead times.",
    icon: Truck,
  },
];

const SAMPLE_OPTIONS = [
  { value: "panel", label: "Panel" },
  { value: "powder", label: "Powder" },
];

const DEFAULT_FORM = {
  name: "",
  phone: "",
  email: "",
  address: "",
  sample: "",
  weight: "",
  numberOfSamples: "",
  note: "",
  pickupDate: "",
};

// ═══════════════════════════════════════════════════════════════
// LocalStorage Key
// ═══════════════════════════════════════════════════════════════
const USER_STORAGE_KEY = "user";

// ═══════════════════════════════════════════════════════════════
// Helper Functions
// ═══════════════════════════════════════════════════════════════
const getUserFromLocalStorage = () => {
  if (typeof window === "undefined") return null;

  try {
    const userData = localStorage.getItem(USER_STORAGE_KEY);
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (error) {
    console.error("Error reading user data from localStorage:", error);
    return null;
  }
};

const buildFullAddress = (user) => {
  const parts = [user.address];

  if (user.city && user.city !== "City") {
    parts.push(user.city);
  }

  if (user.country && user.country !== "Country") {
    parts.push(user.country);
  }

  return parts.filter(Boolean).join(", ");
};

// ═══════════════════════════════════════════════════════════════
// API Service
// ═══════════════════════════════════════════════════════════════
const apiService = {
  submitColorMatchRequest: async (formData) => {
    try {
      const user = getUserFromLocalStorage();

      const formattedData = {
        ...formData,
        pickupDate: formData.pickupDate,
        weight: formData.weight ? String(formData.weight) : "",
        number_of_sample: formData.numberOfSamples
          ? String(formData.numberOfSamples)
          : "",
        ...(user?.user_id && { user_id: user.user_id }),
      };

      console.log("📤 Submitting color match request:", formattedData);

      const response = await axios.post(
        API_ENDPOINTS.COLOR_MATCH_REQUEST,
        formattedData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("📥 API Response:", response.data);

      if (response.data.status === "success" || response.data.success) {
        return {
          success: true,
          message: response.data.message || "Request submitted successfully!",
          data: response.data.data || response.data,
        };
      } else {
        throw new Error(response.data.message || "Failed to submit request");
      }
    } catch (error) {
      console.error("❌ API Error:", error);

      if (error.response) {
        const errorMessage =
          error.response.data?.message ||
          error.response.data?.error ||
          `Server error: ${error.response.status}`;
        throw new Error(errorMessage);
      } else if (error.request) {
        throw new Error(
          "Network error. Please check your connection and try again."
        );
      } else {
        throw new Error(error.message || "An unexpected error occurred");
      }
    }
  },
};

// ═══════════════════════════════════════════════════════════════
// Memoized Components
// ═══════════════════════════════════════════════════════════════

const FeatureCard = memo(function FeatureCard({ feature, index, isVisible }) {
  const IconComponent = feature.icon;

  return (
    <div
      className={`group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transform hover:scale-105 transition-all duration-500 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="p-4 rounded-2xl bg-[#00BEEE] text-white group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-8 h-8" />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center mb-3">
            <Check className="w-6 h-6 mr-3 flex-shrink-0 text-[#E92F3D]" />
            <h3 className="text-xl font-bold text-[#0A2347]">
              {feature.title}
            </h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
});

const StepCard = memo(function StepCard({ step, index, isActive, totalSteps }) {
  const IconComponent = step.icon;

  return (
    <div
      className={`relative group ${isActive ? "scale-105" : ""} transition-all duration-500`}
    >
      {index < totalSteps - 1 && (
        <div className="hidden md:block absolute top-20 left-full w-8 h-0.5 z-10 transform translate-x-4 bg-[#00BEEE]">
          <ArrowRight className="absolute -right-2 -top-2 w-4 h-4 text-[#00BEEE]" />
        </div>
      )}

      <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500 h-full">
        <div className="text-center mb-6">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300 ${
              isActive ? "scale-110 bg-[#E92F3D]" : "bg-[#0A2347]"
            } text-white`}
          >
            <IconComponent className="w-8 h-8" />
          </div>
          <div className="text-6xl font-bold mb-2 opacity-20 text-[#0A2347]">
            {step.number}
          </div>
        </div>

        <h3 className="text-2xl font-bold mb-4 text-center text-[#0A2347]">
          {step.title}
        </h3>
        <p className="text-slate-600 text-center leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
});

const FormInput = memo(function FormInput({
  icon: Icon,
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error,
  min,
  step,
  disabled = false,
  autoFilled = false,
}) {
  return (
    <div className="space-y-2">
      <label className="flex items-center text-sm font-semibold text-slate-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E92F3D]">
          <Icon className="w-5 h-5" />
        </div>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          step={step}
          disabled={disabled}
          className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl bg-white/80 text-slate-900 transition-all duration-200 outline-none
            ${error ? "border-red-400" : "border-slate-200 hover:border-[#00BEEE]"}
            ${autoFilled ? "bg-green-50/50 border-green-200" : ""}
            ${disabled ? "opacity-60 cursor-not-allowed" : ""}
            focus:border-[#E92F3D] focus:ring-4 focus:ring-red-100`}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm flex items-center">
          <span className="mr-1">⚠</span>
          {error}
        </p>
      )}
    </div>
  );
});

// ═══════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════

export default function CoatechColorMatching() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectOpen, setSelectOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const formRef = useRef(null);
  const pickupDateRef = useRef(null);
  const selectRef = useRef(null);

  // Check authentication on mount
  useEffect(() => {
    setIsVisible(true);

    const user = getUserFromLocalStorage();

    if (user) {
      console.log("👤 User found in localStorage:", user);
      setIsLoggedIn(true);
      setUserName(user.user_name);

      // Pre-fill form with user data
      setFormData((prev) => ({
        ...prev,
        name: user.user_name || "",
        email: user.user_email || "",
        phone: user.phone || "",
        address: buildFullAddress(user),
      }));

      toast.success(
        `Welcome back, ${user.user_name}! Your info has been pre-filled.`,
        {
          icon: "👋",
        }
      );
    }

    setIsCheckingAuth(false);
  }, []);

  // Auto-rotate steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Close select when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setSelectOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToForm = useCallback(() => {
    // Check if logged in before scrolling to form
    if (!isLoggedIn) {
      toast.info("Please login to submit a color match request", {
        icon: "🔐",
      });

      if (typeof window !== "undefined") {
        sessionStorage.setItem(
          "redirectAfterLogin",
          window.location.pathname + "#request-form"
        );
      }

      router.push("/login");
      return;
    }

    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [isLoggedIn, router]);

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;

      // Prevent changing email if logged in
      if (name === "email" && isLoggedIn) {
        return;
      }

      setFormData((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
    },
    [isLoggedIn]
  );

  const handlePhoneChange = useCallback((value) => {
    setFormData((prev) => ({ ...prev, phone: value || "" }));
    setErrors((prev) => ({ ...prev, phone: "" }));
  }, []);

  const handleSelectChange = useCallback((value) => {
    setFormData((prev) => ({ ...prev, sample: value }));
    setErrors((prev) => ({ ...prev, sample: "" }));
    setSelectOpen(false);
  }, []);

  const handleDateFocus = useCallback(() => {
    pickupDateRef.current?.showPicker?.();
  }, []);

  const validate = useCallback(() => {
    const errs = {};

    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.phone) errs.phone = "Phone is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email))
      errs.email = "Invalid email format";
    if (!formData.address.trim()) errs.address = "Address is required";
    if (!formData.sample) errs.sample = "Please select a sample type";
    if (!formData.pickupDate) errs.pickupDate = "Pickup date is required";

    if (!formData.numberOfSamples) {
      errs.numberOfSamples = "Number of samples is required";
    } else if (parseInt(formData.numberOfSamples) < 1) {
      errs.numberOfSamples = "Number of samples must be at least 1";
    }

    if (formData.sample === "powder" && !formData.weight) {
      errs.weight = "Weight is required for powder samples";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Double check authentication
      if (!isLoggedIn) {
        toast.error("Please login to submit a request");
        router.push("/login");
        return;
      }

      if (!validate()) {
        toast.error("Please fill in all required fields");
        return;
      }

      setIsSubmitting(true);

      try {
        const loadingToast = toast.loading("Submitting your request...");

        const result = await apiService.submitColorMatchRequest(formData);

        toast.dismiss(loadingToast);
        toast.success(result.message || "Request submitted successfully!");

        setSubmitted(true);

        const user = getUserFromLocalStorage();
        if (user) {
          setFormData({
            ...DEFAULT_FORM,
            name: user.user_name || "",
            email: user.user_email || "",
            phone: user.phone || "",
            address: buildFullAddress(user),
          });
        } else {
          setFormData(DEFAULT_FORM);
        }

        console.log("✅ Request submitted successfully:", result);

        if (typeof window !== "undefined" && window.gtag) {
          window.gtag("event", "form_submit", {
            event_category: "engagement",
            event_label: "color_match_request",
          });
        }
      } catch (error) {
        console.error("❌ Error submitting form:", error);
        toast.error(
          error.message || "Failed to submit request. Please try again."
        );

        if (typeof window !== "undefined" && window.gtag) {
          window.gtag("event", "form_error", {
            event_category: "error",
            event_label: "color_match_request",
            error_message: error.message,
          });
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, validate, isLoggedIn, router]
  );

  const resetForm = useCallback(() => {
    setSubmitted(false);

    const user = getUserFromLocalStorage();
    if (user) {
      setFormData({
        ...DEFAULT_FORM,
        name: user.user_name || "",
        email: user.user_email || "",
        phone: user.phone || "",
        address: buildFullAddress(user),
      });
    } else {
      setFormData(DEFAULT_FORM);
    }

    setErrors({});
  }, []);

  // Get selected option label
  const selectedLabel = SAMPLE_OPTIONS.find(
    (opt) => opt.value === formData.sample
  )?.label;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
      <div className="relative z-10">
        {/* Hero Section */}
        <section
          className={`container mx-auto px-6 py-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block px-6 py-2 rounded-full text-sm font-semibold mb-6 bg-[#E92F3D] text-white animate-fade-in">
              Premium Color Matching Service
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-slate-800 via-blue-800 bg-clip-text text-transparent">
                Custom Color Matching:
              </span>
              <br />
              <span className="text-[#E92F3D]">Precision</span>,
              <span className="text-[#00BEEE]"> Quality</span>, and
              <span className="text-[#0A2347]"> Competitive Pricing</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              At{" "}
              <span className="font-bold text-[#0A2347]">COATECH Coatings</span>
              , we know that the right color is more than just a visual
              choice—it's about consistency, performance, and meeting industry
              demands.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { icon: Star, text: "7,000+ Colors", color: "#E92F3D" },
                { icon: Shield, text: "Industry Compliant", color: "#00BEEE" },
                { icon: Clock, text: "Fast Delivery", color: "#0A2347" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20"
                >
                  <stat.icon
                    className="w-5 h-5 mr-2"
                    style={{ color: stat.color }}
                  />
                  <span className="font-semibold text-slate-700">
                    {stat.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 mb-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-[#0A2347]">
              Why Work with COATECH?
            </h2>
            <div className="w-24 h-1 mx-auto mb-16 rounded-full bg-[#E92F3D]" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {FEATURES.map((feature, index) => (
                <FeatureCard
                  key={index}
                  feature={feature}
                  index={index}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="container mx-auto px-6 mb-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-[#0A2347]">
              Our Simple, Straightforward Process
            </h2>
            <div className="w-24 h-1 mx-auto mb-16 rounded-full bg-[#00BEEE]" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STEPS.map((step, index) => (
                <StepCard
                  key={index}
                  step={step}
                  index={index}
                  isActive={activeStep === index}
                  totalSteps={STEPS.length}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-[#E92F3D] via-[#00BEEE] to-[#0A2347] p-1 rounded-3xl shadow-2xl">
              <div className="bg-white rounded-3xl p-8 sm:p-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#0A2347]">
                  Get Started Today
                </h2>
                <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                  Let's make your color-matching process simple and
                  cost-effective. Fill out the form below and let's talk about
                  how we can support your coating needs.
                </p>

                <button
                  onClick={scrollToForm}
                  className="group relative px-8 sm:px-12 py-4 sm:py-6 bg-[#E92F3D] text-white font-bold text-lg sm:text-xl rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Request a Custom Color Match
                    <ChevronDown className="ml-3 w-6 h-6 group-hover:translate-y-1 transition-transform duration-300" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00BEEE] to-[#0A2347] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section
          ref={formRef}
          className="container mx-auto px-6 pb-20"
          id="request-form"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Form Header */}
              <div className="bg-slate-700 px-8 py-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-full">
                      <Palette className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white">
                        Color Match Request Form
                      </h2>
                      <p className="text-white/80 text-sm sm:text-base">
                        Fill out the form below and we'll get back to you
                        shortly
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Body */}
              <div className="p-6 sm:p-10">
                {/* Show login required message if not logged in */}
                {!isLoggedIn && !isCheckingAuth ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                      <Lock className="w-10 h-10 text-slate-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-700 mb-4">
                      Login Required
                    </h3>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto">
                      Please login to your account to submit a color match
                      request. This helps us process your request faster and
                      keep you updated.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button
                        onClick={() => {
                          sessionStorage.setItem(
                            "redirectAfterLogin",
                            window.location.pathname + "#request-form"
                          );
                          router.push("/login");
                        }}
                        className="px-8 py-3 bg-[#E92F3D] text-white rounded-xl hover:bg-[#d12936] transition-colors flex items-center justify-center gap-2"
                      >
                        <LogIn className="w-5 h-5" />
                        Login to Continue
                      </button>
                      <button
                        onClick={() => {
                          sessionStorage.setItem(
                            "redirectAfterLogin",
                            window.location.pathname + "#request-form"
                          );
                          router.push("/signup");
                        }}
                        className="px-8 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition-colors"
                      >
                        Create Account
                      </button>
                    </div>
                  </div>
                ) : isCheckingAuth ? (
                  <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#E92F3D]"></div>
                  </div>
                ) : submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-green-700 mb-4">
                      Request Submitted Successfully!
                    </h3>
                    <p className="text-slate-600 mb-8 max-w-md mx-auto">
                      Thank you for your color match request. We will process
                      your request and get back to you as soon as possible.
                    </p>
                    <button
                      onClick={resetForm}
                      className="px-8 py-3 bg-[#0A2347] text-white rounded-xl hover:bg-[#0A2347]/90 transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <FormInput
                      icon={User}
                      label="Contact Person"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Contact Person"
                      required
                      error={errors.name}
                      autoFilled={isLoggedIn && !!formData.name}
                    />

                    {/* Email - Readonly when logged in */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-slate-700">
                        Email Address
                        <span className="text-red-500 ml-1">*</span>
                        {isLoggedIn && (
                          <span className="ml-2 text-xs text-green-600 flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E92F3D]">
                          <Mail className="w-5 h-5" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          readOnly={isLoggedIn}
                          className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl transition-all duration-200 outline-none
                            ${errors.email ? "border-red-400" : "border-slate-200"}
                            ${
                              isLoggedIn
                                ? "bg-green-50 border-green-200 text-slate-700 cursor-not-allowed"
                                : "bg-white/80 hover:border-[#00BEEE] focus:border-[#E92F3D] focus:ring-4 focus:ring-red-100"
                            }`}
                        />
                        {isLoggedIn && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2">
                            <Lock className="w-4 h-4 text-green-500" />
                          </div>
                        )}
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-sm flex items-center">
                          <span className="mr-1">⚠</span>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-slate-700">
                        Phone Number{" "}
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div
                        className={`flex items-center border-2 rounded-xl px-4 py-2.5 transition-all duration-200
                          ${errors.phone ? "border-red-400" : "border-slate-200 hover:border-[#00BEEE]"}
                          ${isLoggedIn && formData.phone ? "bg-green-50/50 border-green-200" : "bg-white/80"}
                          focus-within:border-[#E92F3D] focus-within:ring-4 focus-within:ring-red-100`}
                      >
                        <Phone className="w-5 h-5 text-[#E92F3D] mr-3 flex-shrink-0" />
                        <PhoneInput
                          international
                          defaultCountry="EG"
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          placeholder="Enter phone number"
                          className="flex-1 phone-input-custom"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-sm flex items-center">
                          <span className="mr-1">⚠</span>
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <FormInput
                      icon={MapPin}
                      label="Address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Your full address"
                      required
                      error={errors.address}
                      autoFilled={isLoggedIn && !!formData.address}
                    />

                    {/* Sample Type - Custom Select */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-slate-700">
                        Sample Type <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="relative" ref={selectRef}>
                        <div
                          onClick={() => setSelectOpen(!selectOpen)}
                          className={`flex items-center justify-between w-full pl-12 pr-4 py-3.5 border-2 rounded-xl bg-white/80 text-slate-900 transition-all duration-200 cursor-pointer
                            ${errors.sample ? "border-red-400" : "border-slate-200 hover:border-[#00BEEE]"}
                            ${selectOpen ? "border-[#E92F3D] ring-4 ring-red-100" : ""}`}
                        >
                          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E92F3D]">
                            <Package className="w-5 h-5" />
                          </div>
                          <span
                            className={
                              selectedLabel
                                ? "text-slate-900"
                                : "text-slate-400"
                            }
                          >
                            {selectedLabel || "Select sample type"}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                              selectOpen ? "rotate-180" : ""
                            }`}
                          />
                        </div>

                        {/* Dropdown */}
                        {selectOpen && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden animate-fade-in">
                            {SAMPLE_OPTIONS.map((option) => (
                              <div
                                key={option.value}
                                onClick={() => handleSelectChange(option.value)}
                                className={`px-4 py-3 cursor-pointer transition-colors duration-150 flex items-center gap-3
                                  ${
                                    formData.sample === option.value
                                      ? "bg-[#E92F3D]/10 text-[#E92F3D] font-semibold"
                                      : "hover:bg-slate-50 text-slate-700"
                                  }`}
                              >
                                {formData.sample === option.value && (
                                  <Check className="w-4 h-4" />
                                )}
                                <span
                                  className={
                                    formData.sample !== option.value
                                      ? "ml-7"
                                      : ""
                                  }
                                >
                                  {option.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      {errors.sample && (
                        <p className="text-red-500 text-sm flex items-center">
                          <span className="mr-1">⚠</span>
                          {errors.sample}
                        </p>
                      )}
                    </div>

                    {/* Weight (conditional) */}
                    {formData.sample === "powder" && (
                      <FormInput
                        icon={Weight}
                        label="Weight (kg)"
                        name="weight"
                        type="number"
                        value={formData.weight}
                        onChange={handleChange}
                        placeholder="Enter weight in kg"
                        min="0"
                        step="0.1"
                        required
                        error={errors.weight}
                      />
                    )}

                    {/* Number of Samples */}
                    <FormInput
                      icon={Layers}
                      label="Number Of Samples"
                      name="numberOfSamples"
                      type="number"
                      value={formData.numberOfSamples}
                      onChange={handleChange}
                      placeholder="Enter Number Of Samples"
                      min="1"
                      step="1"
                      required
                      error={errors.numberOfSamples}
                    />

                    {/* Pickup Date */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-slate-700">
                        Preferred Pickup Date{" "}
                        <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E92F3D]">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <input
                          type="date"
                          name="pickupDate"
                          value={formData.pickupDate}
                          onChange={handleChange}
                          ref={pickupDateRef}
                          onClick={handleDateFocus}
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-xl bg-white/80 text-slate-900 transition-all duration-200 outline-none cursor-pointer
                            ${errors.pickupDate ? "border-red-400" : "border-slate-200 hover:border-[#00BEEE]"}
                            focus:border-[#E92F3D] focus:ring-4 focus:ring-red-100`}
                        />
                      </div>
                      {errors.pickupDate && (
                        <p className="text-red-500 text-sm flex items-center">
                          <span className="mr-1">⚠</span>
                          {errors.pickupDate}
                        </p>
                      )}
                    </div>

                    {/* Sample Information Alert */}
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-amber-100 rounded-lg flex-shrink-0">
                          <AlertCircle className="w-5 h-5 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-amber-800 text-lg mb-2">
                            Sample Information
                          </h4>
                          <p className="text-amber-700 text-sm mb-4">
                            Please provide detailed information about the
                            submitted sample to ensure accurate color matching:
                          </p>

                          <div className="space-y-1">
                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">•</span>
                              <div>
                                <span className="font-semibold text-amber-800 text-[13px]">
                                  Sample Description
                                </span>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">•</span>
                              <div>
                                <span className="font-semibold text-amber-800 text-[13px]">
                                  Substrate Type
                                </span>
                                <span className="text-amber-700 text-[11px] ml-1">
                                  (Aluminum / Steel / Other)
                                </span>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">•</span>
                              <div>
                                <span className="font-semibold text-amber-800 text-[13px]">
                                  Color Code
                                </span>
                                <span className="text-amber-700 text-[11px] ml-1">
                                  (RAL / Custom / Unknown)
                                </span>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">•</span>
                              <div>
                                <span className="font-semibold text-amber-800 text-[13px]">
                                  Intended Application
                                </span>
                                <span className="text-amber-700 text-[11px] ml-1">
                                  (Architectural / Automotive / Industrial /
                                  etc.)
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Note */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-slate-700">
                        Additional Notes
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-4 text-[#E92F3D]">
                          <FileText className="w-5 h-5" />
                        </div>
                        <textarea
                          name="note"
                          value={formData.note}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Any additional notes or special requirements..."
                          className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl bg-white/80 text-slate-900 transition-all duration-200 outline-none resize-y hover:border-[#00BEEE] focus:border-[#E92F3D] focus:ring-4 focus:ring-red-100"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-10 py-4 bg-gradient-to-r from-[#E92F3D] to-[#d12936] text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                      >
                        {isSubmitting ? (
                          <>
                            <svg
                              className="animate-spin h-5 w-5"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            <span>Submit Request</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }

        /* Phone Input Styles */
        .phone-input-custom {
          width: 100% !important;
        }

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
          margin-right: 8px !important;
        }

        .phone-input-custom .PhoneInputCountrySelect {
          padding: 0 !important;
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
