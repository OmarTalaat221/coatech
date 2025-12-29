"use client";

import React, { useState, useEffect } from "react";
import {
  Palette,
  Sparkles,
  Beaker,
  TrendingUp,
  Zap,
  CheckCircle,
  Eye,
  ArrowRight,
  Star,
  Target,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoatechColorSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeColor, setActiveColor] = useState(0);
  const [hoveredTech, setHoveredTech] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const router = useRouter();

  const technologies = [
    {
      name: "Epoxies",
      color: "bg-red-500",
      description: "Superior adhesion and chemical resistance",
    },
    {
      name: "Urethanes",
      color: "bg-blue-500",
      description: "Excellent weatherability and durability",
    },
    {
      name: "Hybrids",
      color: "bg-green-500",
      description: "Combined performance characteristics",
    },
    {
      name: "TGIC-free",
      color: "bg-purple-500",
      description: "Environmental compliance solutions",
    },
    {
      name: "Primers",
      color: "bg-yellow-500",
      description: "Enhanced substrate protection",
    },
    {
      name: "Polyesters",
      color: "bg-orange-500",
      description: "Versatile performance options",
    },
    {
      name: "Specialty",
      color: "bg-pink-500",
      description: "Custom formulated solutions",
    },
  ];

  const colorShowcase = [
    {
      name: "Vibrant Reds",
      colors: ["#FF3B30", "#FF6B6B", "#DC3545", "#E74C3C"],
    },
    {
      name: "Dynamic Blues",
      colors: ["#007AFF", "#4A90E2", "#3498DB", "#2980B9"],
    },
    {
      name: "Natural Greens",
      colors: ["#34C759", "#2ECC71", "#27AE60", "#16A085"],
    },
    {
      name: "Metallic Finishes",
      colors: ["#C0C0C0", "#FFD700", "#CD7F32", "#708090"],
    },
    {
      name: "Custom Palettes",
      colors: ["#8E44AD", "#E67E22", "#F39C12", "#1ABC9C"],
    },
  ];

  const features = [
    {
      icon: Palette,
      title: "Wide Color Range",
      description: "Thousands of standard colors plus custom matching",
    },
    {
      icon: Sparkles,
      title: "Special Effects",
      description: "Metallic, textured, and decorative finishes",
    },
    {
      icon: Beaker,
      title: "Advanced Chemistry",
      description: "Multiple coating technologies for every need",
    },
    {
      icon: TrendingUp,
      title: "Trend Tracking",
      description: "Latest color trends and market preferences",
    },
    {
      icon: Zap,
      title: "Fast Turnaround",
      description: "In-stock colors and quick custom development",
    },
    {
      icon: Target,
      title: "Precision Matching",
      description: "Exact color reproduction every time",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveColor((prev) => (prev + 1) % colorShowcase.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="h-1 w-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
              The right color, when and where you need it
            </h1>
          </div>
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
            {/* Main Description */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <Palette className="w-8 h-8 text-red-500" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Complete Color Solutions
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                Our Coatech products are available in a wide assortment of
                colors, textures and glosses. You can also choose from a range
                of technologies, including: epoxies, urethanes, hybrids,
                TGIC-free, primers, polyesters and specialty chemistries.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Coatech Powder Coatings offer the breadth and flexibility you
                need for your finishing requirements, with a wide assortment of
                in-stock colors and textures, as well as special effect finishes
                and custom colors available just-in-time.
              </p>
            </div>

            {/* Technologies Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Beaker className="w-6 h-6 text-red-500" />
                <span>Available Technologies</span>
              </h3>
              <div className="grid  grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="relative p-4 bg-white rounded-lg border border-gray-200 hover:border-red-300 transition-all duration-300 cursor-pointer group"
                    onMouseEnter={() => setHoveredTech(index)}
                    onMouseLeave={() => setHoveredTech(null)}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-4 h-4 ${tech.color} rounded-full shadow-md group-hover:scale-125 transition-transform`}
                      ></div>
                      <span className="font-semibold text-gray-900">
                        {tech.name}
                      </span>
                    </div>
                    {hoveredTech === index && (
                      <div className="absolute z-10 left-0 top-full mt-2 bg-gray-900 text-white text-xs p-2 rounded shadow-lg max-w-xs">
                        {tech.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Expert Services */}
            <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-4 sm:p-8 border border-red-200">
              <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Star className="w-6 h-6 text-red-500" />
                <span>Expert Color Services</span>
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Coatech color experts track international color preferences and
                the latest trends to develop new colors and palettes that
                differentiate our customers, support their brands. Our color
                stylists and chemists offer inspiring color services that
                deliver the ideal shade, tone, value and saturation every time,
                expertly taking color from conception to the market with
                batch-after-batch consistency.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Color Matching</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Trend Analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">
                    Custom Development
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">
                    Quality Consistency
                  </span>
                </div>
              </div>
            </div>

            {/* Business Continuity */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Uninterrupted Operations
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Whether you are running a job shop or a finishing line at an
                OEM, your manufacturing cannot halt. That's why we offer a wide
                variety of in-stock powder coatings to support your operations,
                along with the technical support and expertise to keep your
                business on the move.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-700">
                    In-Stock Availability
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-blue-700">
                    Technical Support
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-purple-50 px-3 py-2 rounded-full">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm font-medium text-purple-700">
                    Expert Consultation
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Dynamic Color Showcase */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="sticky top-8 space-y-6">
              {/* Dynamic Color Explosion */}
              <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl h-80">
                <div className="absolute inset-0">
                  {/* <video  autoPlay={true} playsInline={true} loop width="w-full h-full absolute inset-0" src="https://api.coatechcoatings.com/wp-content/uploads/2025/02/AdobeStock_326505254-1.mp4"></video> */}
                  <video
                    src="https://api.coatechcoatings.com/wp-content/uploads/2025/02/AdobeStock_326505254-1.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    // poster="/images/about-poster.jpg"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>

                {/* <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(50)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${1 + Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div> */}

                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      Infinite Color Possibilities
                    </h3>
                    <p className="text-white/90">
                      From vibrant primaries to subtle metallics
                    </p>
                  </div>
                </div>
              </div>

              {/* Color Palette Showcase */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    Color Collections
                  </h3>
                  <div className="flex space-x-2">
                    {colorShowcase.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveColor(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeColor ? "bg-red-500" : "bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">
                    {colorShowcase[activeColor].name}
                  </h4>
                  <div className="grid grid-cols-4 gap-2">
                    {colorShowcase[activeColor].colors.map((color, index) => (
                      <div
                        key={index}
                        className="aspect-square rounded-lg shadow-md hover:scale-105 transition-transform cursor-pointer"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                  >
                    <feature.icon className="w-8 h-8 text-red-500 mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => router.push("/catalogs")}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg flex items-center justify-center space-x-3 group"
              >
                <Eye className="w-5 h-5" />
                <span>Catalogs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div
          className={`mt-16 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">
                Why Choose Coatech Colors?
              </h3>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Experience the perfect combination of color expertise, technical
                innovation, and reliable service that keeps your business moving
                forward.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Extensive Selection</h4>
                <p className="text-gray-400 text-sm">
                  Thousands of colors and finishes in stock
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Fast Delivery</h4>
                <p className="text-gray-400 text-sm">
                  Quick turnaround on standard and custom colors
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Precise Matching</h4>
                <p className="text-gray-400 text-sm">
                  Exact color reproduction every time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
