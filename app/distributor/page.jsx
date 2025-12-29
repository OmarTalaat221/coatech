"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  Building2,
  Calendar,
  MapPin,
  Globe,
  Palette,
  Target,
  Phone,
  Mail,
  Printer,
  Link,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function DistributorRegistration() {
  const [formData, setFormData] = useState({
    companyName: "",
    foundationYear: "",
    address: "",
    city: "",
    country: "",
    turnover: "",
    industry: "",
    otherBrands: "",
    targetRegion: "",
  });

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  // Authentication check
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (
        !window.localStorage.getItem("token") ||
        !window.localStorage.getItem("user")
      ) {
        Swal.fire({
          title: "Access Denied",
          text: "You need to be logged in to access the distributor registration page",
          icon: "warning",
          confirmButtonText: "Login Now",
        }).then((result) => {
          router.push("/login");
        });
      } else {
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }
    }
  }, [router]);

  const [isVisible, setIsVisible] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Germany",
    "France",
    "Italy",
    "Spain",
    "Netherlands",
    "Australia",
    "Japan",
    "China",
    "India",
  ];

  const industries = [
    "Automotive",
    "Aerospace",
    "Construction",
    "Marine",
    "Industrial Equipment",
    "Electronics",
    "Furniture",
    "Architecture",
    "Oil & Gas",
    "Manufacturing",
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-red-100">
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
            Loading Distributor Registration Page...
          </div>
          <div className="text-gray-500">
            Please wait while we verify your account.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 md:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div> */}
        {/* <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div> */}
        {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div> */}
      </div>

      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4 animate-fade-in">
            Distributor Registration
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full transform scale-x-0 animate-scale-x"></div>
          <p className="text-slate-600 mt-6 text-lg max-w-2xl mx-auto opacity-0 animate-fade-in-delay">
            Join our network of premium coating solution distributors worldwide
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12 transform hover:scale-[1.01] transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Company Name */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                  Company Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      handleInputChange("companyName", e.target.value)
                    }
                    onFocus={() => setFocusedField("companyName")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter your company name"
                  />
                </div>
              </div>

              {/* Foundation Year */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                  Foundation Year
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.foundationYear}
                    onChange={(e) =>
                      handleInputChange("foundationYear", e.target.value)
                    }
                    onFocus={() => setFocusedField("foundationYear")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="e.g., 2020"
                  />
                </div>
              </div>

              {/* Central Office Address */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  Central Office Address
                </label>
                <div className="relative">
                  <textarea
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    onFocus={() => setFocusedField("address")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                    placeholder="Enter your complete address"
                  />
                </div>
              </div>

              {/* City */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  City
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    onFocus={() => setFocusedField("city")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter your city"
                  />
                </div>
              </div>

              {/* Country */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Globe className="w-5 h-5 mr-2 text-blue-600" />
                  Country
                </label>
                <div className="relative">
                  <select
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                    onFocus={() => setFocusedField("country")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg appearance-none cursor-pointer hover:border-slate-300"
                  >
                    <option value="">Choose a Country</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Phone className="w-5 h-5 mr-2 text-blue-600" />
                  Contact Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["contact-number"]}
                    onChange={(e) =>
                      handleInputChange("contact-number", e.target.value)
                    }
                    onFocus={() => setFocusedField("contact-number")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter your contact number"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Mail className="w-5 h-5 mr-2 text-blue-600" />
                  E-mail Address
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["Email"]}
                    onChange={(e) => handleInputChange("Email", e.target.value)}
                    onFocus={() => setFocusedField("Email")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter your Email"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Printer className="w-5 h-5 mr-2 text-blue-600" />
                  Fax Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["fax"]}
                    onChange={(e) => handleInputChange("fax", e.target.value)}
                    onFocus={() => setFocusedField("fax")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter Fax Number"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Link className="w-5 h-5 mr-2 text-blue-600" />
                  Website URL
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["website-url"]}
                    onChange={(e) =>
                      handleInputChange("website-url", e.target.value)
                    }
                    onFocus={() => setFocusedField("website-url")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter Website URL"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Contact Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["contact-name"]}
                    onChange={(e) =>
                      handleInputChange("contact-name", e.target.value)
                    }
                    onFocus={() => setFocusedField("contact-name")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter Contact Name"
                  />
                  =
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Title
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["title"]}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    onFocus={() => setFocusedField("title")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="Enter Title"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Other Regional offices and warehouses
                </label>
                <div className="relative">
                  <textarea
                    type="text"
                    value={formData["other"]}
                    onChange={(e) => handleInputChange("other", e.target.value)}
                    onFocus={() => setFocusedField("other")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Banking Reference
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["bankingreference"]}
                    onChange={(e) =>
                      handleInputChange("bankingreference", e.target.value)
                    }
                    onFocus={() => setFocusedField("bankingreference")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Trade References
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["tradeRef"]}
                    onChange={(e) =>
                      handleInputChange("tradeRef", e.target.value)
                    }
                    onFocus={() => setFocusedField("tradeRef")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Number of Employees
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["number-of-employees"]}
                    onChange={(e) =>
                      handleInputChange("number-of-employees", e.target.value)
                    }
                    onFocus={() => setFocusedField("number-of-employees")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Number of Sales Representatives (Direct or Through
                  Sub-Distributors)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["numberOfSales"]}
                    onChange={(e) =>
                      handleInputChange("numberOfSales", e.target.value)
                    }
                    onFocus={() => setFocusedField("numberOfSales")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Username
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["username"]}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    onFocus={() => setFocusedField("username")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                  />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Company Turnover */}

              {/* Industry Field */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Palette className="w-5 h-5 mr-2 text-blue-600" />
                  The industry Field of your present company activity
                </label>
                <div className="relative">
                  <select
                    value={formData.industry}
                    onChange={(e) =>
                      handleInputChange("industry", e.target.value)
                    }
                    onFocus={() => setFocusedField("industry")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg appearance-none cursor-pointer hover:border-slate-300"
                  >
                    <option value="">Select Industry</option>
                    {industries.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Other Brand Products */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Palette className="w-5 h-5 mr-2 text-blue-600" />
                  Do you supply any other brand of powder coatings products? IF
                  YES, please specify the region and brand name
                </label>
                <div className="relative">
                  <textarea
                    value={formData.otherBrands}
                    onChange={(e) =>
                      handleInputChange("otherBrands", e.target.value)
                    }
                    onFocus={() => setFocusedField("otherBrands")}
                    onBlur={() => setFocusedField("")}
                    rows="4"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                    placeholder="Please specify regions and brand names if applicable"
                  />
                </div>
              </div>

              {/* Target Region */}
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Target className="w-5 h-5 mr-2 text-blue-600" />
                  Which country or region do you intend to supply COETECH PAINTS
                  powder coatings?
                </label>
                <div className="relative">
                  <textarea
                    value={formData.targetRegion}
                    onChange={(e) =>
                      handleInputChange("targetRegion", e.target.value)
                    }
                    onFocus={() => setFocusedField("targetRegion")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                    placeholder="Specify your target markets and regions"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  What manufacturers do you currently carry on a non-exclusıve
                  basıs or exclusıve basıs?
                </label>
                <div className="relative">
                  <textarea
                    value={formData["manufacturers"]}
                    onChange={(e) =>
                      handleInputChange("manufacturers", e.target.value)
                    }
                    onFocus={() => setFocusedField("manufacturers")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  What type of products do you presently supply?
                </label>
                <div className="relative">
                  <textarea
                    value={formData["product-type"]}
                    onChange={(e) =>
                      handleInputChange("product-type", e.target.value)
                    }
                    onFocus={() => setFocusedField("product-type")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  Market segment size and your position in the market segment?
                </label>
                <div className="relative">
                  <textarea
                    value={formData["segment"]}
                    onChange={(e) =>
                      handleInputChange("segment", e.target.value)
                    }
                    onFocus={() => setFocusedField("segment")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  Analysis of your competitıon in your country (total sales by
                  competitors, market share, your target market share position
                  for the next three years)
                </label>
                <div className="relative">
                  <textarea
                    value={formData["analysis"]}
                    onChange={(e) =>
                      handleInputChange("analysis", e.target.value)
                    }
                    onFocus={() => setFocusedField("analysis")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  Do you have any powder coatings experıence? if yes, how long?
                </label>
                <div className="relative">
                  <textarea
                    value={formData["powder"]}
                    onChange={(e) =>
                      handleInputChange("powder", e.target.value)
                    }
                    onFocus={() => setFocusedField("powder")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  Company Registration Papers
                </label>
                <div className="relative">
                  <input
                    type="file"
                    value={formData["company"]}
                    onChange={(e) =>
                      handleInputChange("company", e.target.value)
                    }
                    onFocus={() => setFocusedField("company")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  {/* <Target className="w-5 h-5 mr-2 text-blue-600" /> */}
                  TAX Registration/W9 Form (USA Only)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    value={formData["tax"]}
                    onChange={(e) => handleInputChange("tax", e.target.value)}
                    onFocus={() => setFocusedField("tax")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300 resize-none"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                  Last 3 years, Company Turnover:
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.turnover}
                    onChange={(e) =>
                      handleInputChange("turnover", e.target.value)
                    }
                    onFocus={() => setFocusedField("turnover")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder="e.g., $2.5M annually"
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["passowrd"]}
                    onChange={(e) =>
                      handleInputChange("passowrd", e.target.value)
                    }
                    onFocus={() => setFocusedField("passowrd")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder=""
                  />
                </div>
              </div>
              <div className="group">
                <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData["conf-password"]}
                    onChange={(e) =>
                      handleInputChange("conf-password", e.target.value)
                    }
                    onFocus={() => setFocusedField("conf-password")}
                    onBlur={() => setFocusedField("")}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300"
                    placeholder=""
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-12 text-center">
            <button className="group relative px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
              <span className="relative z-10">Submit Registration</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse"></div>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-x {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s forwards;
        }

        .animate-scale-x {
          animation: scale-x 1s ease-out 0.6s forwards;
        }
      `}</style>
    </div>
  );
}
