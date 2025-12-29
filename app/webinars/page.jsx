"use client";
import React, { useState } from "react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import {
  Calendar,
  Mail,
  Phone,
  User,
  Briefcase,
  MapPin,
  Globe,
} from "lucide-react";

const Page = () => {
  const [formData, setFormData] = useState({
    name: "",
    professionalTitle: "",
    company: "",
    address: "",
    city: "",
    country: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    try {
      // Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const bannerText = [
    {
      subtitle: "Professional Development",
      title: "Coatech Webinar Registration",
      description:
        "Join our expert-led webinars to enhance your powder coating knowledge and skills. Register below to secure your spot.",
    },
  ];

  const breadcrumbs = [
    {
      label: "Webinars",
      href: "",
    },
  ];

  return (
    <div className=" min-h-screen">
      <PagesBanner
        textOptions={bannerText}
        showSideNav={true}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
      />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-16 bg-white rounded-2xl shadow-2xl p-8 transition-all duration-500 hover:shadow-3xl animate-slide-in">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-red-200 to-red-300 rounded-full">
              <User className="w-6 h-6 text-red-900" />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-red-900 tracking-tight drop-shadow-lg">
              Registration Form
            </h2>
          </div>

          <div className="pl-2 md:pl-8">
            {submitted ? (
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-700 mb-2">
                  Registration Successful!
                </h3>
                <p className="text-gray-600">
                  Thank you for registering for our webinar. You will receive a
                  confirmation email with all the details shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <tbody>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50 w-1/4">
                          Name
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <User className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your full name"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Professional Title
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <Briefcase className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="professionalTitle"
                              value={formData.professionalTitle}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your job title"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Company
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <Briefcase className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your company name"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Address
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <MapPin className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="address"
                              value={formData.address}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your address"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          City
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <MapPin className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your city"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Country
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <Globe className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="text"
                              name="country"
                              value={formData.country}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your country"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-300">
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Email
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <Mail className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your email address"
                            />
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td className="font-bold text-red-900 p-4 bg-red-50">
                          Phone
                        </td>
                        <td className="p-4">
                          <div className="flex items-center">
                            <Phone className="w-5 h-5 text-red-400 mr-2" />
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                              placeholder="Your phone number"
                            />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-center mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5 text-white"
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
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      "Register"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
