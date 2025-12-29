"use client";

import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Send,
  Linkedin,
  Users,
  Leaf,
  Wrench,
  Locate,
  Globe,
} from "lucide-react";
import { useRouter } from "next/navigation";

const CoatechFooter = () => {
  const router = useRouter();
  const features = [
    {
      icon: <Wrench className="w-8 h-8 text-yellow-400" />,
      title: "High-Performance Powder Coatings",
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-400" />,
      title: "Expert Technical Support",
    },
    {
      icon: <Globe className="w-8 h-8 text-yellow-400" />,
      title: "Worldwide Reach with Cost-Effective Solutions",
    },
    {
      icon: <Leaf className="w-8 h-8 text-yellow-400" />,
      title: "Trusted Sustainable & Eco-Friendly Solutions",
    },
  ];

  const socialIcons = [
    {
      icon: <Facebook className="w-5 h-5" />,
      href: "https://www.facebook.com/profile.php?id=61577029316512",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      href: "https://www.instagram.com/coatechcoatings/",
    },
    {
      icon: <Twitter className="w-5 h-5" />,
      href: "https://x.com/COATECHCoatings",
    },
    {
      icon: <Youtube className="w-5 h-5" />,
      href: "https://www.youtube.com/@COATECH-tk2he",
    },
    { icon: <Send className="w-5 h-5" />, href: "https://t.me/c/2019002562/5" },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://www.linkedin.com/newsletters/coatech-science-solutions-7248734865703989248",
    },
  ];

  const goToCertification = () => {
    if (localStorage.getItem("user")) {
      router.push("/become-a-coatech-certified-applicator");
    } else {
      router.push("/login");
    }
  };

  const goToDistributor = () => {
    if (localStorage.getItem("user")) {
      router.push("/distributor");
    } else {
      router.push("/login");
    }
  };

  return (
    <footer className="bg-[#092143] text-white">
      {/* Top Features Bar */}
      <div className="bg-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="flex-shrink-0">{feature.icon}</div>
                <h3 className="text-sm font-semibold leading-tight">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Company Info */}
            <div className="space-y-8">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <img
                  className="w-[250px]"
                  src="https://api.coatechcoatings.com/wp-content/uploads/2025/01/11.png"
                  alt=""
                />
              </div>

              {/* Company Message */}
              <div className="space-y-4">
                <p className="text-lg font-medium">
                  At <span className="text-cyan-400 font-bold">COATECH</span>{" "}
                  Coatings, we care
                </p>
                <p className="text-cyan-400 text-xl font-semibold">
                  Let's talk!
                </p>
              </div>
              <div className="flex gap-1 justify-center items-center mb-8">
                <Locate className="w-8 h-8 text-yellow-400" />
                <p className="text-sm font-semibold leading-tight">
                  Location :
                </p>
                <p className="text-sm font-semibold leading-tight">
                  Columbia Ave, Lancaster, Pennsylvania, USA.
                </p>
              </div>
              {/* Social Media Icons */}
              <div className="flex space-x-3">
                {socialIcons.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-red-500 hover:bg-red-600 flex items-center justify-center rounded transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Middle Column - CTAs */}
            <div className="space-y-8">
              {/* Become Certified */}
              <div className="bg-slate-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-center">
                  Become a coatech certified applicator
                </h3>
                <button
                  onClick={goToCertification}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded transition-colors duration-200"
                >
                  Apply Now
                </button>
              </div>

              {/* Become Distributor */}
              <div className="bg-slate-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-center">
                  BECOME A COATECH POWDER COATINGS DISTRIBUTOR
                </h3>
                <button
                  onClick={goToDistributor}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded transition-colors duration-200"
                >
                  Register Now
                </button>
              </div>
            </div>

            {/* Right Column - Map */}
            <div className="bg-slate-800 p-4 rounded-lg">
              <div className="relative h-64 bg-green-100 rounded overflow-hidden">
                {/* Simulated Map */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-300">
                  <iframe
                    className="w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d439432.6817274079!2d30.825988!3d30.632046000000003!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2sus!4v1752500368636!5m2!1sen!2sus"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-700 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            Copyright © {new Date().getFullYear()} Coatech Coatings. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default CoatechFooter;
