"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Download,
  BookOpen,
  Award,
  Users,
  Target,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Globe,
  DownloadIcon,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoatechPowderCoatingGuide() {
  const [isVisible, setIsVisible] = useState(false);
  const [particleAnimation, setParticleAnimation] = useState(false);
  const [downloadCount, setDownloadCount] = useState(2847);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);

  const [showPopup, setShowPopup] = useState(false);

  const bookOptions = [
    {
      href: "/Comprehensive Technical Guide.pdf",
      title: "English",
      description:
        "Download our comprehensive guide for powder coating techniques and best practices.",
      colorClass: "amber",
      bgGradient: "from-amber-50 to-amber-100/50",
      borderColor: "border-amber-200/50 hover:border-amber-300",
      iconBg: "bg-amber-500 group-hover:bg-amber-600",
      titleColor: "text-amber-900 group-hover:text-amber-700",
      linkColor: "text-amber-600",
    },
    {
      href: "/Comprehensive Technical Guide.pdf",
      title: "Arabic",
      description:
        "Download our comprehensive guide for powder coating techniques and best practices.",
      colorClass: "red",
      bgGradient: "from-red-50 to-red-100/50",
      borderColor: "border-red-200/50 hover:border-red-300",
      iconBg: "bg-red-500 group-hover:bg-red-600",
      titleColor: "text-red-900 group-hover:text-red-700",
      linkColor: "text-red-600",
    },
    {
      href: "/BOOKCOATECH.pdf",
      title: "French",
      description:
        "Advanced troubleshooting for powder coating issues and solutions.",
      colorClass: "blue",
      bgGradient: "from-blue-50 to-blue-100/50",
      borderColor: "border-blue-200/50 hover:border-blue-300",
      iconBg: "bg-blue-500 group-hover:bg-blue-600",
      titleColor: "text-blue-900 group-hover:text-blue-700",
      linkColor: "text-blue-600",
    },
  ];

  useEffect(() => {
    setIsVisible(true);
    setParticleAnimation(true);

    // Simulate download counter animation
    const interval = setInterval(() => {
      setDownloadCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("user");
    setIsLoggedIn(!!token);
  }, []);

  const handleDownload = (e, fileUrl) => {
    e.preventDefault();

    if (!isLoggedIn) {
      router.push("/login");
    } else {
      // Create a temporary link and trigger download
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const benefits = [
    {
      icon: Award,
      text: "Premium Quality Materials",
      color: "text-yellow-500",
    },
    { icon: Users, text: "Expert Technical Support", color: "text-blue-500" },
    { icon: Target, text: "Precision Application", color: "text-green-500" },
    { icon: Zap, text: "Innovative Solutions", color: "text-purple-500" },
  ];

  const features = [
    "Comprehensive application techniques",
    "Industry best practices & standards",
    "Troubleshooting guide & solutions",
    "Equipment selection & maintenance",
    "Quality control procedures",
    "Safety protocols & guidelines",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-1 w-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              COATECH <span className="text-red-500">Coatings</span>
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl">
            Your Trusted Partner for Superior Powder Coating Solutions
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Mission Statement */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Our Mission
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                COATECH: More than a powder coating manufacturer — your trusted
                partner in achieving lasting success. Our mission goes beyond
                providing premium products; we deliver technical support,
                unparalleled expertise, and in-depth industry knowledge to help
                your business excel.
              </p>
            </div>

            {/* Core Philosophy */}
            <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8 border border-red-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Our Philosophy
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We believe exceptional powder coating requires more than quality
                materials. That's why we stand by you every step of the way,
                offering expert guidance, innovative solutions, and dedicated
                support. Our aim is to ensure your projects meet the highest
                standards of quality, durability, and performance.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                  >
                    <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
                    <span className="text-sm font-medium text-gray-700">
                      {benefit.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Manual Introduction */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <BookOpen className="w-6 h-6 text-red-500" />
                <h3 className="text-xl font-bold text-gray-900">
                  Comprehensive Resource Guide
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                To support you further, we invite you to download our
                comprehensive{" "}
                <span className="font-semibold text-red-600">
                  Powder Coating Manual
                </span>{" "}
                — a detailed guide designed to deepen your knowledge, refine
                your techniques, and maximize the potential of our products.
                Whether you're an industry veteran or just starting, this
                invaluable resource will help elevate your work to new heights.
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Section */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Dedicated Support Team</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Should you require any additional technical assistance,
                consultation, or customized solutions, please do not hesitate to
                reach out to our dedicated team. At COATECH, your success is our
                top priority, and we are always ready to support you in
                achieving{" "}
                <span className="text-red-400 font-semibold">
                  excellence and innovation
                </span>{" "}
                in every project.
              </p>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-red-400" />
                  <span className="text-sm">Global Support Network</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-red-400" />
                  <span className="text-sm">Expert Consultation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced Guide Visual */}
          <div className="sticky top-[80px]">
            <img
              className="w-full h-[700px] object-contain"
              src="https://api.coatechcoatings.com/wp-content/uploads/2025/04/3.png"
              alt=""
            />
          </div> 
          <div className="relative w-fit mx-auto">
            {showPopup && (
              <div
                ref={popupRef}
                className="absolute top-[75%] left-0 transform sm:-translate-x-1/2 translate-x-0 mt-2 z-50 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden w-60 animate-in fade-in-0 zoom-in-95 duration-200"
              >
                {/* Header */}
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-700">
                      Choose Language
                    </h3>
                    <button
                      onClick={() => setShowPopup(false)}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
                    >
                      <X className="w-3 h-3 text-gray-400" />
                    </button>
                  </div>
                </div>

                {/* Options */}
                <div className="p-2">
                  {bookOptions.map((book, index) => (
                    <a
                      key={index}
                      href={book.href}
                      onClick={(e) => handleDownload(e, book.href)}
                      className="group block p-2 hover:bg-gray-50 rounded-md transition-all duration-200 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`p-1.5 ${book.iconBg} rounded-md transition-colors duration-300`}
                        >
                          <FileText className="w-3 h-3 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 text-[11px] sm:text-sm">
                            {book.title}
                          </h4>
                        </div>
                        <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all duration-300" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <button
              ref={buttonRef}
              onClick={() => setShowPopup(!showPopup)}
              className=" border-[2px] border-red-600 flex items-center gap-2 mx-auto mt-4 hover:bg-red-700 hover:text-white text-red-600  px-8 py-4 w-fit rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <DownloadIcon />
              <span>Download</span>
            </button>
          </div>
          {/* <button
            onClick={(e) => handleDownload(e, "/BOOKCOATECH.pdf")}
            className="w-full bg-co-red text-white hover:bg-red-800  font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg flex items-center justify-center space-x-3 group"
          >
            <Download className="w-5 h-5 group-hover:animate-bounce" />
            <span>Download now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button> */}
        </div>

        {/* Bottom CTA */}
        {/* <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Coating Process?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of professionals who trust COATECH for their powder
              coating needs. Download our comprehensive guide and start
              achieving superior results today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Get Started Today
              </button>
              <button className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                Contact Our Experts
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
