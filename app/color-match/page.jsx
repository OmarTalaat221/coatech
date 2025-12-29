"use client";

import React, { useState, useEffect } from "react";
import {
  Check,
  Palette,
  Zap,
  Shield,
  DollarSign,
  Users,
  ArrowRight,
  Send,
  Star,
  Award,
  Truck,
  Clock,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoatechColorMatching() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const router = useRouter();
  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Match Any Existing Color or Develop a New One",
      description:
        "Whether you need an exact match to an existing finish or want to create a unique custom color, we deliver precision.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Reliable, Industry-Compliant Formulations",
      description:
        "Our coatings are manufactured to meet strict performance standards for durability, weather resistance, and chemical resilience.",
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Cost-Effective & Scalable Solutions",
      description:
        "Competitive pricing, flexible payment terms, and bulk production capacity ensure cost savings without sacrificing quality.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Hassle-Free, Manufacturer-Backed Process",
      description:
        "As a direct manufacturer, we handle everything—from formulation to production and delivery—ensuring consistency and efficiency.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Submit a Sample",
      description:
        "Fill out our quick online form, and we'll arrange a free pickup of your 1 lb sample or pretreated panel—at no cost to you.",
      icon: <Send className="w-8 h-8" />,
    },
    {
      number: "02",
      title: "Precision Color Matching & Quality Testing",
      description:
        "Our R&D team analyzes the sample to ensure an exact match with equal or superior quality.",
      icon: <Award className="w-8 h-8" />,
    },
    {
      number: "03",
      title: "Better Pricing, Direct Delivery",
      description:
        "Once approved, we'll offer a competitive price, maintain or improve quality, and ship directly to your warehouse—reducing costs and lead times.",
      icon: <Truck className="w-8 h-8" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"
          style={{ backgroundColor: "#E92F3D" }}
        ></div>
        {/* <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-pulse delay-500" style={{backgroundColor: '#0A2347'}}></div> */}
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div
          className={`container mx-auto px-6 py-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div
              className="inline-block px-6 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in"
              style={{ backgroundColor: "#E92F3D", color: "white" }}
            >
              Premium Color Matching Service
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-slate-800 via-blue-800 bg-clip-text text-transparent">
                Custom Color Matching:
              </span>
              <br />
              <span style={{ color: "#E92F3D" }}>Precision</span>,
              <span style={{ color: "#00BEEE" }}> Quality</span>, and
              <span style={{ color: "#0A2347" }}> Competitive Pricing</span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              At{" "}
              <span className="font-bold" style={{ color: "#0A2347" }}>
                COATECH Coatings
              </span>
              , we know that the right color is more than just a visual
              choice—it's about consistency, performance, and meeting industry
              demands.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20">
                <Star className="w-5 h-5 mr-2" style={{ color: "#E92F3D" }} />
                <span className="font-semibold text-slate-700">
                  7,000+ Colors
                </span>
              </div>
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20">
                <Shield className="w-5 h-5 mr-2" style={{ color: "#00BEEE" }} />
                <span className="font-semibold text-slate-700">
                  Industry Compliant
                </span>
              </div>
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20">
                <Clock className="w-5 h-5 mr-2" style={{ color: "#0A2347" }} />
                <span className="font-semibold text-slate-700">
                  Fast Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Why Work with COATECH Section */}
          <div className="max-w-7xl mx-auto mb-20">
            <h2
              className="text-4xl md:text-5xl font-bold text-center mb-4"
              style={{ color: "#0A2347" }}
            >
              Why Work with COATECH?
            </h2>
            <div
              className="w-24 h-1 mx-auto mb-16 rounded-full"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`group bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transform hover:scale-105 transition-all duration-500 ${
                    isVisible ? "animate-fade-in-up" : ""
                  }`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div
                        className="p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: "#00BEEE", color: "white" }}
                      >
                        {feature.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <Check
                          className="w-6 h-6 mr-3 flex-shrink-0"
                          style={{ color: "#E92F3D" }}
                        />
                        <h3
                          className="text-xl font-bold"
                          style={{ color: "#0A2347" }}
                        >
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Process Section */}
          <div className="max-w-7xl mx-auto mb-20">
            <h2
              className="text-4xl md:text-5xl font-bold text-center mb-4"
              style={{ color: "#0A2347" }}
            >
              Our Simple, Straightforward Process
            </h2>
            <div
              className="w-24 h-1 mx-auto mb-16 rounded-full"
              style={{ backgroundColor: "#00BEEE" }}
            ></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`relative group ${
                    activeStep === index ? "scale-105" : ""
                  } transition-all duration-500`}
                >
                  {/* Connection Line */}
                  {index < steps.length - 1 && (
                    <div
                      className="hidden md:block absolute top-20 left-full w-8 h-0.5 z-10 transform translate-x-4"
                      style={{ backgroundColor: "#00BEEE" }}
                    >
                      <ArrowRight
                        className="absolute -right-2 -top-2 w-4 h-4"
                        style={{ color: "#00BEEE" }}
                      />
                    </div>
                  )}

                  <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="text-center mb-6">
                      <div
                        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300 ${
                          activeStep === index ? "scale-110" : ""
                        }`}
                        style={{
                          backgroundColor:
                            activeStep === index ? "#E92F3D" : "#0A2347",
                          color: "white",
                        }}
                      >
                        {step.icon}
                      </div>
                      <div
                        className="text-6xl font-bold mb-2 opacity-20"
                        style={{ color: "#0A2347" }}
                      >
                        {step.number}
                      </div>
                    </div>

                    <h3
                      className="text-2xl font-bold mb-4 text-center"
                      style={{ color: "#0A2347" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-center leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="max-w-4xl mx-auto text-center">
            <div
              className="bg-gradient-to-r p-1 rounded-3xl shadow-2xl"
              style={{
                background: `linear-gradient(135deg, #E92F3D, #00BEEE, #0A2347)`,
              }}
            >
              <div className="bg-white rounded-3xl p-12">
                <h2
                  className="text-4xl md:text-5xl font-bold mb-6"
                  style={{ color: "#0A2347" }}
                >
                  Get Started Today
                </h2>
                <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                  Let's make your color-matching process simple and
                  cost-effective. Send us your sample today and let's talk about
                  how we can support your coating needs.
                </p>

                <button
                  onClick={() =>
                    router.push("/color-match/request-color-match")
                  }
                  className="group relative px-12 py-6 text-white font-bold text-xl rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                  style={{ backgroundColor: "#E92F3D" }}
                >
                  <span className="relative z-10 flex items-center">
                    Request a Custom Color Match
                    <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, #00BEEE, #0A2347)`,
                    }}
                  ></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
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
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
