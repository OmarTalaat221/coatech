"use client";

import React, { useState } from "react";
import PagesBanner from "./../../components/PagesBanner/PagesBanner";
import ContactSection from "../../components/HomePge/ContactUs";
import {
  Award,
  Eye,
  Headphones,
  Headset,
  Phone,
  PhoneCall,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

const Contact_us = () => {
  const aboutBannerText = [
    {
      subtitle: "Learn About Our Company",
      title: "Contact Us",
      description: "Start the Conversation. We’re Listening.",
    },
  ];
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    {
      icon: <Headset className="w-5 h-5" />, // Represents technical/customer support
      title: "Technical Support",
      email: "Support@coatechcoatings.com",
    },
    {
      icon: <ShoppingCart className="w-5 h-5" />, // Represents sales
      title: "Sales",
      email: "Sales@coatechcoatings.com",
    },
    {
      icon: <Headphones className="w-5 h-5" />,
      title: "Customer Service",
      phone: "+1 (717) 947-3331", // Consider replacing with your real number
      email: "info@coatechcoatings.com",
    },
  ];

  // Breadcrumbs for the contact-us page
  const breadcrumbs = [{ label: "Contact Us", href: "" }];

  return (
    <div>
      <PagesBanner
        textOptions={aboutBannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/banner.jpg"
      />

      <div className="grid grid-cols-1 container max-w-6xl mx-auto md:grid-cols-3 gap-4 my-12">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl border-2 border-transparent transition-all duration-300 cursor-pointer ${
              hoveredFeature === index
                ? "border-red-500 bg-red-50 shadow-lg transform"
                : "bg-white/70 hover:bg-white shadow-md hover:shadow-lg"
            }`}
            onMouseEnter={() => setHoveredFeature(index)}
            onMouseLeave={() => setHoveredFeature(null)}
          >
            <div
              className={`text-red-500 mb-3 transform transition-all duration-300 ${
                hoveredFeature === index ? "" : ""
              }`}
            >
              {feature.icon}
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
            {feature.phone && (
              <p className="text-gray-600 text-sm">
                <a href={`tel:${feature.phone}`}>{feature.phone}</a>
              </p>
            )}
            {feature.email && (
              <p className="text-gray-600 text-sm">
                <a href={`mailto:${feature.email}`}>{feature.email}</a>
              </p>
            )}
          </div>
        ))}
      </div>

      <ContactSection />
    </div>
  );
};

export default Contact_us;
