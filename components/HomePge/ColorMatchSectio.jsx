"use client";

import React, { useState, useEffect } from "react";
import {
  Palette,
  Sparkles,
  Award,
  Eye,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

const ColorMatchSection = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [colorCount, setColorCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  // Animate color count on component mount
  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      let current = 0;
      const increment = 7000 / 50;
      const counter = setInterval(() => {
        current += increment;
        if (current >= 7000) {
          current = 7000;
          clearInterval(counter);
        }
        setColorCount(Math.floor(current));
      }, 30);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <Award className="w-5 h-5" />,
      title: "Premium Quality",
      description: "Industry-leading standards",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Innovation First",
      description: "Cutting-edge technology",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: "Perfect Match",
      description: "Precise color matching",
    },
  ];

  const colorPowders = [
    { color: "bg-red-500", delay: "0s" },
    { color: "bg-green-500", delay: "0.1s" },
    { color: "bg-blue-500", delay: "0.2s" },
    { color: "bg-purple-500", delay: "0.3s" },
    { color: "bg-yellow-500", delay: "0.4s" },
    { color: "bg-pink-500", delay: "0.5s" },
    { color: "bg-orange-500", delay: "0.6s" },
    { color: "bg-indigo-500", delay: "0.7s" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            <Palette className="w-4 h-4" />
            Color Match
          </div>
          <h1 className="text-2xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-6">
            We take pride in offering over{" "}
            <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              {colorCount.toLocaleString()}
            </span>{" "}
            premium colors and textures
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-8">
              {/* Main Description */}
              <div className="prose prose-lg text-gray-700 leading-relaxed">
                <p className=" text-base sm:text-xl leading-relaxed">
                  As a distinguished manufacturer, we take pride in offering
                  over{" "}
                  <span className="font-bold text-base sm:text-xl text-red-500">
                    7,000 premium colors and textures
                  </span>
                  . Our commitment to quality and innovation positions us at the
                  forefront of the industry, enabling businesses and
                  professional coaters to transform their projects into
                  masterpieces.
                </p>

                <p className="text-base sm:text-lg text-gray-600 mt-6">
                  <span className="font-semibold text-base sm:text-gray-900">
                    COLOR MATCHING
                  </span>{" "}
                  At COATECH, we don't just supply powder coatings; we deliver a
                  promise of durability, sustainability, and beauty. Our color
                  matching service ensures that your unique vision becomes a
                  vibrant reality.
                </p>

                <p className="text-base sm:text-lg text-gray-600">
                  Supported by our dedicated customer care team, your experience
                  with COATECH Coatings will set a new standard for what you
                  expect from a coatings provider. Choose COATECH Coatings,
                  where your world becomes more colorful, and your projects
                  stand the test of time.
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className={`p-4 sm:p-6 rounded-2xl border-2 border-transparent transition-all duration-300 ${
                      hoveredFeature === index
                        ? "border-red-500 bg-red-50 shadow-lg transform scale-[1.02]"
                        : "bg-white/70 hover:bg-white shadow-md hover:shadow-lg"
                    }`}
                    onMouseEnter={() => setHoveredFeature(index)}
                    onMouseLeave={() => setHoveredFeature(null)}
                  >
                    <div
                      className={`text-red-500 mb-3 transform transition-all duration-300 ${
                        hoveredFeature === index ? "scale-[1.02]" : ""
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-base sm:text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="mt-12">
                <button
                  onClick={() => router.push("/color-match")}
                  className="group bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-sm sm:w-full w-fit sm:text-lg shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 flex items-center gap-3"
                >
                  Color Match
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-gray-200 flex-wrap ">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Quality Assured</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Expert Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Main Color Powder Image */}
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-transparent to-blue-500/20"></div>

                {/* Color Powder Piles */}
                <img
                  src="https://api.coatechcoatings.com/wp-content/uploads/2025/02/2-768x451.jpg"
                  alt=""
                />

                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-white/30 rounded-full animate-pulse"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${2 + Math.random() * 2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-xl opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full blur-xl opacity-60 animate-pulse"></div>

              {/* Stats Card */}
              <div className="absolute -bottom-8 left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Palette className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {colorCount.toLocaleString()}+
                    </p>
                    <p className="text-sm text-gray-600">Premium Colors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounceIn {
          0% {
            transform: scale(0) translateY(20px);
            opacity: 0;
          }
          60% {
            transform: scale(1.1) translateY(-10px);
            opacity: 1;
          }
          100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ColorMatchSection;
