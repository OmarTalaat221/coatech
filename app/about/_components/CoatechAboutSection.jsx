"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  Award,
  Users,
  Sparkles,
  Leaf,
  Zap,
  Shield,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoatechAboutSection() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "30+ Years Experience",
      description: "Industry-leading expertise in coatings technology",
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Sustainable Solutions",
      description: "Eco-friendly and innovative coating products",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Trusted Partnership",
      description: "Collaborative approach to customer challenges",
    },
  ];

  const industries = [
    "Electrical Systems",
    "Agriculture",
    "Construction",
    "Transportation",
    "Sports Equipment",
    "Earth Moving",
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Subtle border patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 border-2 border-co-red rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 border border-purple-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 border-2 border-cyan-400 rounded-full animate-bounce delay-500"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative min-h-screen">
          {/* Left Content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-16 opacity-0"
            }`}
          >
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-red-500">
                <div className="w-8 h-0.5 border-t-2 border-red-500"></div>
                <span className="text-sm font-semibold tracking-wider uppercase">
                  About CoaTech
                </span>
              </div>

              <h1 className="text-5xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Leading the Future of
                <span className="text-transparent bg-gradient-to-r from-co-red to-co-dark-blue bg-clip-text block">
                  Coating Innovation
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-700 leading-relaxed">
              COATECH is a global coatings company focused on providing
              customers with innovative, colorful and sustainable solutions.
              With more than 30 years of experience in the coatings industry,
              COATECH offers a wide variety of high-performance powder
              industrial coatings that serve many different industrial
              customers.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              We develop and deliver the coatings and specialty materials that
              our customers have trusted for more than 30 years. Through
              dedication and industry-leading expertise, we solve our customers'
              biggest challenges, collaborating closely to find the right path
              forward.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`border-2 rounded-xl p-4 transition-all duration-500 hover:scale-105 hover:shadow-lg ${
                    activeFeature === index
                      ? "border-co-red shadow-md"
                      : "border-gray-200"
                  }`}
                >
                  <div className="text-co-from-co-red mb-2">{feature.icon}</div>
                  <h3 className="text-gray-900 font-semibold mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Industries */}
            {/* <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  Industries We Serve
                </h3>
                <div className="flex flex-wrap gap-2">
                  {industries.map((industry, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-blue-700 rounded-full text-sm border-2 border-co-red hover:border-co-from-co-red transition-colors cursor-pointer hover:shadow-sm"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div> */}

            {/* CTA Button */}
            <div className="flex space-x-4">
              <button onClick={()=> router.push("/get-quote")} className="text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 hover:scale-105 shadow-lg hover:shadow-xl border-2 border-co-from-co-red bg-gradient-to-r from-co-red to-co-dark-blue hover:from-co-red hover:to-co-dark-blue">
                <span>Explore Solutions</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={()=>router.push("/contact-us")} className="border-2 border-gray-400 text-gray-800 px-8 py-4 rounded-lg font-semibold hover:border-gray-600 hover:text-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-md">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Content - Enhanced Card */}
          <div className="flex justify-center items-center">
            <img
              src="https://res.cloudinary.com/dkc5klynm/image/upload/v1752499871/ABOUTUS_zzwhzd.png"
              alt="coatech"
              className="w-full  object-cover "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
