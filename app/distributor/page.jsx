"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Upload,
  FileText,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import axios from "axios";
import { base_url } from "../../components/base_url/base_url";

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
    "contact-number": "",
    Email: "",
    fax: "",
    "website-url": "",
    "contact-name": "",
    title: "",
    other: "",
    bankingreference: "",
    tradeRef: "",
    "number-of-employees": "",
    numberOfSales: "",
    username: "",
    manufacturers: "",
    "product-type": "",
    segment: "",
    analysis: "",
    powder: "",
    password: "",
    "conf-password": "",
    supplyRegionsAndBrands: "",
  });

  // ---------- file state ----------
  const [companyFile, setCompanyFile] = useState(null);
  const [taxFile, setTaxFile] = useState(null);
  const [companyFileUrl, setCompanyFileUrl] = useState("");
  const [taxFileUrl, setTaxFileUrl] = useState("");
  const [uploadingCompany, setUploadingCompany] = useState(false);
  const [uploadingTax, setUploadingTax] = useState(false);

  const companyFileRef = useRef(null);
  const taxFileRef = useRef(null);

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ---------- auth check ----------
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
        }).then(() => {
          router.push("/login");
        });
      } else {
        setTimeout(() => setIsLoading(false), 1000);
      }
    }
  }, [router]);

  const [isVisible, setIsVisible] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // ---------- helpers ----------
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getToken = () =>
    typeof window !== "undefined" ? window.localStorage.getItem("token") : "";

  // ---------- PDF uploader ----------
  const uploadPdf = async (file, setUploading, setUrl) => {
    if (!file) return "";

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file_attachment", file);

      const res = await axios.post(`${base_url}user/pdf_uploader.php`, fd, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (res.data?.status == "success") {
        setUrl(res.data.message);
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: `${file.name} uploaded successfully`,
          showConfirmButton: false,
          timer: 2000,
        });
        return res.data.message;
      } else {
        throw new Error(res.data?.message || "Upload failed");
      }
    } catch (err) {
      console.error("PDF upload error:", err);
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: err.message || "Could not upload file",
      });
      return "";
    } finally {
      setUploading(false);
    }
  };

  const handleCompanyFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompanyFile(file);
    await uploadPdf(file, setUploadingCompany, setCompanyFileUrl);
  };

  const handleTaxFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTaxFile(file);
    await uploadPdf(file, setUploadingTax, setTaxFileUrl);
  };

  // ---------- form submit ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!formData.companyName.trim()) {
      Swal.fire("Validation", "Company Name is required", "warning");
      return;
    }
    if (!formData.username.trim()) {
      Swal.fire("Validation", "Username is required", "warning");
      return;
    }
    if (!formData.password) {
      Swal.fire("Validation", "Password is required", "warning");
      return;
    }
    if (formData.password !== formData["conf-password"]) {
      Swal.fire("Validation", "Passwords do not match", "warning");
      return;
    }

    setIsSubmitting(true);

    try {
      // upload any files that haven't been uploaded yet
      let companyPath = companyFileUrl;
      let taxPath = taxFileUrl;

      if (companyFile && !companyFileUrl) {
        companyPath = await uploadPdf(
          companyFile,
          setUploadingCompany,
          setCompanyFileUrl
        );
      }
      if (taxFile && !taxFileUrl) {
        taxPath = await uploadPdf(taxFile, setUploadingTax, setTaxFileUrl);
      }

      // map to API payload
      const payload = {
        company_name: formData.companyName,
        foundation_year: formData.foundationYear,
        central_office_address: formData.address,
        city: formData.city,
        country: formData.country,

        contact_number: formData["contact-number"],
        email: formData.Email,
        fax_number: formData.fax,
        website_url: formData["website-url"],

        contact_name: formData["contact-name"],
        title: formData.title,

        other_regional_offices: formData.other,
        banking_reference: formData.bankingreference,
        trade_references: formData.tradeRef,

        number_of_employees: formData["number-of-employees"],
        number_of_sales_reps: formData.numberOfSales,

        username: formData.username,
        password: formData.password,

        industry_field: formData.industry,
        company_turnover: formData.turnover,

        other_brands_supplied: formData.otherBrands,
        supply_regions_and_brands: formData.supplyRegionsAndBrands,
        target_supply_regions: formData.targetRegion,
        target_markets: formData.targetRegion,

        manufacturers_carried: formData.manufacturers,
        product_types_supplied: formData["product-type"],

        market_segment_size: formData.segment,
        competition_analysis: formData.analysis,

        powder_coatings_experience: formData.powder,

        company_registration_papers: companyPath,
        tax_registration_file: taxPath,
      };

      const res = await axios.post(
        `${base_url}user/distributors/add_distributor.php`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      if (res.data?.status == "success") {
        Swal.fire({
          icon: "success",
          title: "Registration Submitted!",
          text:
            res.data?.message ||
            "Your distributor application has been submitted successfully.",
          confirmButtonText: "OK",
        }).then(() => {
          router.push("/");
        });
      } else {
        throw new Error(res.data?.message || "Submission failed");
      }
    } catch (err) {
      console.error("Submit error:", err);
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: err.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------- static data ----------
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
    "Egypt",
    "Saudi Arabia",
    "UAE",
    "Turkey",
    "South Africa",
    "Brazil",
    "Mexico",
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
    "Powder Coatings & Industrial Chemicals",
  ];

  // ---------- loading screen ----------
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

  // ---------- shared input classes ----------
  const inputClass =
    "w-full px-6 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-lg placeholder-slate-400 hover:border-slate-300";

  // ---------- render ----------
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="fixed inset-0 overflow-hidden pointer-events-none" />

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
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full transform scale-x-0 animate-scale-x" />
          <p className="text-slate-600 mt-6 text-lg max-w-2xl mx-auto opacity-0 animate-fade-in-delay">
            Join our network of premium coating solution distributors worldwide
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-8 md:p-12 transform hover:scale-[1.01] transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              {/* =================== LEFT COLUMN =================== */}
              <div className="space-y-8">
                {/* Company Name */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                    Company Name <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      handleInputChange("companyName", e.target.value)
                    }
                    onFocus={() => setFocusedField("companyName")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter your company name"
                  />
                </div>

                {/* Foundation Year */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                    Foundation Year
                  </label>
                  <input
                    type="number"
                    value={formData.foundationYear}
                    onChange={(e) =>
                      handleInputChange("foundationYear", e.target.value)
                    }
                    onFocus={() => setFocusedField("foundationYear")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="e.g., 2020"
                  />
                </div>

                {/* Central Office Address */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                    Central Office Address
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    onFocus={() => setFocusedField("address")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                    placeholder="Enter your complete address"
                  />
                </div>

                {/* City */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    onFocus={() => setFocusedField("city")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter your city"
                  />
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
                      className={`${inputClass} appearance-none cursor-pointer`}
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

                {/* Contact Number */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Phone className="w-5 h-5 mr-2 text-blue-600" />
                    Contact Number
                  </label>
                  <input
                    type="text"
                    value={formData["contact-number"]}
                    onChange={(e) =>
                      handleInputChange("contact-number", e.target.value)
                    }
                    onFocus={() => setFocusedField("contact-number")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter your contact number"
                  />
                </div>

                {/* Email */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Mail className="w-5 h-5 mr-2 text-blue-600" />
                    E-mail Address
                  </label>
                  <input
                    type="email"
                    value={formData.Email}
                    onChange={(e) => handleInputChange("Email", e.target.value)}
                    onFocus={() => setFocusedField("Email")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter your Email"
                  />
                </div>

                {/* Fax */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Printer className="w-5 h-5 mr-2 text-blue-600" />
                    Fax Number
                  </label>
                  <input
                    type="text"
                    value={formData.fax}
                    onChange={(e) => handleInputChange("fax", e.target.value)}
                    onFocus={() => setFocusedField("fax")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter Fax Number"
                  />
                </div>

                {/* Website URL */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Link className="w-5 h-5 mr-2 text-blue-600" />
                    Website URL
                  </label>
                  <input
                    type="text"
                    value={formData["website-url"]}
                    onChange={(e) =>
                      handleInputChange("website-url", e.target.value)
                    }
                    onFocus={() => setFocusedField("website-url")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter Website URL"
                  />
                </div>

                {/* Contact Name */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={formData["contact-name"]}
                    onChange={(e) =>
                      handleInputChange("contact-name", e.target.value)
                    }
                    onFocus={() => setFocusedField("contact-name")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter Contact Name"
                  />
                </div>

                {/* Title */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    onFocus={() => setFocusedField("title")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter Title"
                  />
                </div>

                {/* Other Regional Offices */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Other Regional offices and warehouses
                  </label>
                  <textarea
                    value={formData.other}
                    onChange={(e) => handleInputChange("other", e.target.value)}
                    onFocus={() => setFocusedField("other")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                    placeholder="List other offices / warehouses"
                  />
                </div>

                {/* Banking Reference */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Banking Reference
                  </label>
                  <input
                    type="text"
                    value={formData.bankingreference}
                    onChange={(e) =>
                      handleInputChange("bankingreference", e.target.value)
                    }
                    onFocus={() => setFocusedField("bankingreference")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter banking reference"
                  />
                </div>

                {/* Trade References */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Trade References
                  </label>
                  <input
                    type="text"
                    value={formData.tradeRef}
                    onChange={(e) =>
                      handleInputChange("tradeRef", e.target.value)
                    }
                    onFocus={() => setFocusedField("tradeRef")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter trade references"
                  />
                </div>

                {/* Number of Employees */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Number of Employees
                  </label>
                  <input
                    type="text"
                    value={formData["number-of-employees"]}
                    onChange={(e) =>
                      handleInputChange("number-of-employees", e.target.value)
                    }
                    onFocus={() => setFocusedField("number-of-employees")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="e.g. 120"
                  />
                </div>

                {/* Number of Sales Reps */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Number of Sales Representatives (Direct or Through
                    Sub-Distributors)
                  </label>
                  <input
                    type="text"
                    value={formData.numberOfSales}
                    onChange={(e) =>
                      handleInputChange("numberOfSales", e.target.value)
                    }
                    onFocus={() => setFocusedField("numberOfSales")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="e.g. 18"
                  />
                </div>

                {/* Username */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Username <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    onFocus={() => setFocusedField("username")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Choose a username"
                  />
                </div>
              </div>

              {/* =================== RIGHT COLUMN =================== */}
              <div className="space-y-8">
                {/* Industry */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Palette className="w-5 h-5 mr-2 text-blue-600" />
                    The industry field of your present company activity
                  </label>
                  <div className="relative">
                    <select
                      value={formData.industry}
                      onChange={(e) =>
                        handleInputChange("industry", e.target.value)
                      }
                      onFocus={() => setFocusedField("industry")}
                      onBlur={() => setFocusedField("")}
                      className={`${inputClass} appearance-none cursor-pointer`}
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

                {/* Other Brands */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Palette className="w-5 h-5 mr-2 text-blue-600" />
                    Do you supply any other brand of powder coatings products?
                    If YES, please specify the region and brand name
                  </label>
                  <textarea
                    value={formData.otherBrands}
                    onChange={(e) =>
                      handleInputChange("otherBrands", e.target.value)
                    }
                    onFocus={() => setFocusedField("otherBrands")}
                    onBlur={() => setFocusedField("")}
                    rows="4"
                    className={`${inputClass} resize-none`}
                    placeholder="Please specify regions and brand names if applicable"
                  />
                </div>

                {/* Supply Regions & Brands */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Target className="w-5 h-5 mr-2 text-blue-600" />
                    Supply Regions & Brand Names
                  </label>
                  <textarea
                    value={formData.supplyRegionsAndBrands}
                    onChange={(e) =>
                      handleInputChange(
                        "supplyRegionsAndBrands",
                        e.target.value
                      )
                    }
                    onFocus={() => setFocusedField("supplyRegionsAndBrands")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                    placeholder="e.g. Egypt (Cairo, Delta) – Jotun, BASF"
                  />
                </div>

                {/* Target Region */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Target className="w-5 h-5 mr-2 text-blue-600" />
                    Which country or region do you intend to supply COETECH
                    PAINTS powder coatings?
                  </label>
                  <textarea
                    value={formData.targetRegion}
                    onChange={(e) =>
                      handleInputChange("targetRegion", e.target.value)
                    }
                    onFocus={() => setFocusedField("targetRegion")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                    placeholder="Specify your target markets and regions"
                  />
                </div>

                {/* Manufacturers */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    What manufacturers do you currently carry on a non-exclusive
                    or exclusive basis?
                  </label>
                  <textarea
                    value={formData.manufacturers}
                    onChange={(e) =>
                      handleInputChange("manufacturers", e.target.value)
                    }
                    onFocus={() => setFocusedField("manufacturers")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Product Types */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    What type of products do you presently supply?
                  </label>
                  <textarea
                    value={formData["product-type"]}
                    onChange={(e) =>
                      handleInputChange("product-type", e.target.value)
                    }
                    onFocus={() => setFocusedField("product-type")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Market Segment */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Market segment size and your position in the market segment?
                  </label>
                  <textarea
                    value={formData.segment}
                    onChange={(e) =>
                      handleInputChange("segment", e.target.value)
                    }
                    onFocus={() => setFocusedField("segment")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Competition Analysis */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Analysis of your competition in your country (total sales by
                    competitors, market share, your target market share position
                    for the next three years)
                  </label>
                  <textarea
                    value={formData.analysis}
                    onChange={(e) =>
                      handleInputChange("analysis", e.target.value)
                    }
                    onFocus={() => setFocusedField("analysis")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Powder Coatings Experience */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Do you have any powder coatings experience? If yes, how
                    long?
                  </label>
                  <textarea
                    value={formData.powder}
                    onChange={(e) =>
                      handleInputChange("powder", e.target.value)
                    }
                    onFocus={() => setFocusedField("powder")}
                    onBlur={() => setFocusedField("")}
                    rows="3"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* -------- FILE UPLOADS -------- */}

                {/* Company Registration Papers */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Company Registration Papers
                  </label>
                  <div
                    onClick={() => companyFileRef.current?.click()}
                    className={`relative cursor-pointer border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                      companyFileUrl
                        ? "border-green-400 bg-green-50"
                        : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    <input
                      ref={companyFileRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleCompanyFileChange}
                      className="hidden"
                    />
                    {uploadingCompany ? (
                      <div className="flex items-center justify-center gap-3">
                        <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                        <span className="text-blue-600 font-medium">
                          Uploading…
                        </span>
                      </div>
                    ) : companyFileUrl ? (
                      <div className="flex items-center justify-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        <span className="text-green-700 font-medium">
                          {companyFile?.name || "Uploaded"}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 text-slate-400" />
                        <span className="text-slate-500">
                          Click to upload Company Registration PDF
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tax Registration */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    TAX Registration / W9 Form (USA Only)
                  </label>
                  <div
                    onClick={() => taxFileRef.current?.click()}
                    className={`relative cursor-pointer border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                      taxFileUrl
                        ? "border-green-400 bg-green-50"
                        : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    <input
                      ref={taxFileRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleTaxFileChange}
                      className="hidden"
                    />
                    {uploadingTax ? (
                      <div className="flex items-center justify-center gap-3">
                        <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                        <span className="text-blue-600 font-medium">
                          Uploading…
                        </span>
                      </div>
                    ) : taxFileUrl ? (
                      <div className="flex items-center justify-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        <span className="text-green-700 font-medium">
                          {taxFile?.name || "Uploaded"}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 text-slate-400" />
                        <span className="text-slate-500">
                          Click to upload Tax Registration PDF
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Company Turnover */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                    Last 3 years, Company Turnover:
                  </label>
                  <input
                    type="text"
                    value={formData.turnover}
                    onChange={(e) =>
                      handleInputChange("turnover", e.target.value)
                    }
                    onFocus={() => setFocusedField("turnover")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="e.g., $2.5M annually"
                  />
                </div>

                {/* Password */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Password <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Enter password"
                  />
                </div>

                {/* Confirm Password */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3 text-lg">
                    Confirm Password{" "}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    type="password"
                    value={formData["conf-password"]}
                    onChange={(e) =>
                      handleInputChange("conf-password", e.target.value)
                    }
                    onFocus={() => setFocusedField("conf-password")}
                    onBlur={() => setFocusedField("")}
                    className={inputClass}
                    placeholder="Confirm password"
                  />
                  {formData.password &&
                    formData["conf-password"] &&
                    formData.password !== formData["conf-password"] && (
                      <p className="text-red-500 text-sm mt-2">
                        Passwords do not match
                      </p>
                    )}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-12 text-center">
              <button
                type="submit"
                disabled={isSubmitting || uploadingCompany || uploadingTax}
                className="group relative px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    "Submit Registration"
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>
        </form>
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
