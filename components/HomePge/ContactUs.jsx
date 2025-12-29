"use client";

import React, { useState } from "react";
import { Facebook, Twitter, Youtube } from "lucide-react";
import { useRouter } from "next/navigation";

const ContactSection = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <div className="bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-1 h-8 bg-red-500 mr-4"></div>
                <h2 className="text-3xl font-bold text-gray-900">CONTACT US</h2>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                Contact our sales and engineering professionals to clarify your
                requirements, get your questions answered, and learn about our
                powder coating! Just send us a message
              </p>
            </div>

            {/* Social Media Icons
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61577029316512"
                target="_blank"
                className="w-12 h-12 bg-red-500 hover:bg-red-600 flex items-center justify-center rounded transition-colors duration-200"
              >
                <Facebook className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://x.com/COATECHCoatings"
                target="_blank"
                className="w-12 h-12 bg-red-500 hover:bg-red-600 flex items-center justify-center rounded transition-colors duration-200"
              >
                <Twitter className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://www.youtube.com/@COATECH-tk2he"
                target="_blank"
                className="w-12 h-12 bg-red-500 hover:bg-red-600 flex items-center justify-center rounded transition-colors duration-200"
              >
                <Youtube className="w-6 h-6 text-white" />
              </a>
            </div>

            
            <button
              onClick={() => router.push("/about")}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded transition-colors duration-200"
            >
              Learn About Us
            </button> */}
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none"
                ></textarea>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-lg transition-colors duration-200 text-lg"
              >
                SEND
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
