"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  Factory,
  Zap,
  Tractor,
  Building,
  Truck,
  Trophy,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const router = useRouter();
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const industries = [
    { icon: Factory, name: "Manufacturing", color: "text-blue-500" },
    { icon: Zap, name: "Electrical Systems", color: "text-yellow-500" },
    { icon: Tractor, name: "Agricultural Machinery", color: "text-green-500" },
    { icon: Building, name: "Construction", color: "text-gray-500" },
    { icon: Truck, name: "Transportation", color: "text-red-500" },
    { icon: Trophy, name: "Sports Equipment", color: "text-purple-500" },
  ];

  const features = [
    "Over 30 years of industry expertise",
    "Wide range of industrial coating solutions",
    "Trusted by leading manufacturers",
    "Sustainable product development",
    "Community engagement focus",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-block">
            <div className="h-1 w-20 bg-gradient-to-r from-red-500 to-red-600 mb-6 mx-auto rounded-full"></div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              ABOUT <span className="text-red-500">COATECH</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Delivering Innovative Coating Solutions with Precision and
              Excellence
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-1 gp-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                With over 30 years in the coatings field, Coatech provides a
                wide range of industrial coatings for diverse sectors. These
                include manufacturing, electrical system components,
                agricultural machinery, construction, and earth-moving
                equipment.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                We also serve transportation parts and the sports equipment
                industry. Our trusted coatings and specialty materials have been
                relied upon for decades. Through dedication and expertise, we
                solve customers' challenges with tailored solutions.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Our team collaborates to ensure sustainable growth and customer
                satisfaction. Coatech is proud of its heritage of innovation,
                sustainable product development, and community engagement.
              </p>
            </div>

            {/* Industries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Industries We Serve
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {industries.map((industry, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group"
                    >
                      <industry.icon
                        className={`w-5 h-5 ${industry.color} group-hover:scale-110 transition-transform`}
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {industry.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features Carousel */}
              <div className="flex flex-col gap-10">
                <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium opacity-90">
                      Key Highlight
                    </span>
                  </div>
                  <p className="text-lg font-medium transition-all duration-500">
                    {features[activeFeature]}
                  </p>
                  <div className="flex space-x-2 mt-4">
                    {features.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveFeature(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeFeature ? "bg-white" : "bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {/* CTA Section */}
                <div className="space-y-4">
                  <p className="text-lg font-medium text-gray-900">
                    Whether you need durability, aesthetics, or custom
                    solutions, our team delivers precision, innovation, and
                    lasting results for every surface.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => router.push("/about")}
                      className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                    >
                      <span>Learn About Us</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() =>
                        typeof window != "undefined" &&
                        router.push("/get-quote")
                      }
                      className="border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Get Quote</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced Image Section */}
        </div>

        {/* Bottom Stats */}
        <div
          className={`mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {[
            { number: "30+", label: "Years Experience" },
            { number: "1000+", label: "Projects Completed" },
            { number: "50+", label: "Industries Served" },
            { number: "24/7", label: "Customer Support" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-3xl font-bold text-red-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
