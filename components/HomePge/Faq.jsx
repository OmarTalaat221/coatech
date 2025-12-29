"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Search,
  Sparkles,
  Zap,
  Shield,
  Rocket,
} from "lucide-react";
import { useRouter } from "next/navigation";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

  const faqData = [
    {
      issue: "Chipping",
      cause:
        "Insufficient coating thickness, poor adhesion, mechanical impacts or stress on coated parts.",
      solution: [
        "Ensure the coating is applied to the specified thickness.",
        "Improve adhesion through proper surface preparation.",
        "Use powder formulations designed for high durability.",
      ],
    },
    {
      issue: "Poor Abrasion Resistance",
      cause:
        "Use of non-durable powder coatings, inadequate curing or film thickness.",
      solution: [
        "Choose powders with high abrasion resistance.",
        "Ensure proper curing to achieve maximum hardness and durability.",
      ],
    },
    {
      issue: "Poor Flow",
      cause:
        "Incorrect application techniques, equipment settings, inconsistent powder formulations.",
      solution: [
        "Adjust application techniques and equipment settings.",
        "Use consistent, high-quality powder formulations.",
      ],
    },
    {
      issue: "Fluidization Problems",
      cause:
        "Poor powder quality, environmental conditions, equipment malfunctions.",
      solution: [
        "Use high-quality powder and control environmental conditions.",
        "Regularly maintain and calibrate equipment for optimal performance.",
      ],
    },
    {
      issue: "Plugged Hoses",
      cause:
        "Contamination or moisture in the powder or air supply, improper equipment maintenance.",
      solution: [
        "Ensure air supply is clean and dry.",
        "Clean and maintain equipment to prevent blockages.",
      ],
    },
    {
      issue: "Poor Recoatability",
      cause: "Incompatibility between layers, improper surface preparation.",
      solution: [
        "Use powder coatings that are compatible for multiple layers.",
        "Prepare surfaces adequately before recoating.",
      ],
    },
    {
      issue: "Spitting or Surging",
      cause: "Inconsistent powder feed or air pressure, equipment issues.",
      solution: [
        "Optimize powder feed and air pressure settings.",
        "Regularly inspect and maintain equipment to prevent issues.",
      ],
    },
    {
      issue: "Metallic Appearance Issues",
      cause:
        "Inconsistent application or curing conditions, variations in powder formulations.",
      solution: [
        "Use consistent application techniques and curing conditions.",
        "Select high-quality, consistent metallic powder formulations.",
      ],
    },
    {
      issue: "Penetration Issues",
      cause:
        "Poor electrostatic attraction, airflow, inadequate equipment settings.",
      solution: [
        "Adjust electrostatic settings and airflow for better penetration.",
        "Ensure equipment settings are correct for the application.",
      ],
    },
    {
      issue: "Uneven Film Thickness",
      cause:
        "Inconsistent application techniques, equipment issues, variations in powder delivery rates.",
      solution: [
        "Maintain consistent application techniques and monitor equipment.",
        "Ensure powder delivery rates are consistent for uniform coverage.",
      ],
    },
    {
      issue: "Back Ionization",
      cause:
        "Excess film thickness, improper grounding, incorrect spray distance, high KV settings.",
      solution: [
        "Lower the KV settings to minimize the electrical field strength.",
        "Ensure all hooks and racks are clean and have proper contact.",
        "Maintain an appropriate gun-to-part distance (10-14 inches) to minimize excessive ion current.",
        "Use grounded counter electrodes and current/voltage control to manage charge buildup.",
      ],
    },
    {
      issue: "Poor Adhesion",
      cause:
        "Insufficient surface preparation or contamination, incorrect curing temperatures or times, improper pre-treatment.",
      solution: [
        "Ensure the substrate is properly cleaned and pretreated.",
        "Confirm that the curing process is appropriate for the powder used.",
        "Use proper pretreatment methods such as phosphating or sandblasting to enhance adhesion.",
      ],
    },
    {
      issue: "Poor Corrosion Resistance",
      cause:
        "Inadequate surface preparation, use of non-corrosion-resistant powders.",
      solution: [
        "Select powders designed for corrosion resistance.",
        "Enhance the pretreatment process, including the use of conversion coatings to protect the substrate.",
      ],
    },
    {
      issue: "Color Change (Yellowing)",
      cause: "Overbaking, exposure to high temperatures, UV exposure.",
      solution: [
        "Carefully control curing times and temperatures to avoid overbaking.",
        "Use powders that are stable under UV exposure for outdoor applications.",
      ],
    },
    {
      issue: "Orange Peel Effect",
      cause:
        "Incorrect gun settings, high film thickness, variations in curing conditions, substrate issues.",
      solution: [
        "Optimize spray gun settings to ensure even application.",
        "Maintain consistent film thickness across the surface.",
        "Ensure uniform curing conditions to prevent variations.",
      ],
    },
    {
      issue: "Cratering",
      cause:
        "Contamination on the substrate or in the powder, incompatible powder formulations.",
      solution: [
        "Ensure a contaminant-free environment and clean substrate.",
        "Use powder formulations that are compatible and enhance flow properties.",
      ],
    },
    {
      issue: "Pinholes",
      cause:
        "Trapped air or moisture in the substrate or powder, rapid curing processes.",
      solution: [
        "Preheat parts to release trapped air or moisture before coating.",
        "Allow proper outgassing during the curing process.",
      ],
    },
    {
      issue: "Charging Issues",
      cause:
        "Faulty equipment, poor grounding, incorrect powder delivery rates.",
      solution: [
        "Maintain and test equipment regularly.",
        "Ensure efficient charging and deposition by adjusting powder delivery rates.",
      ],
    },
    {
      issue: "Color Differences",
      cause: "Variations in powder batches, application techniques.",
      solution: [
        "Use powder from the same batch to ensure color consistency.",
        "Implement standardized application procedures to maintain uniformity.",
      ],
    },
    {
      issue: "Gloss Issues",
      cause:
        "Variations in film thickness or curing conditions, substrate irregularities.",
      solution: [
        "Ensure uniform film thickness and curing conditions.",
        "Prepare substrates to ensure they are clean and uniform.",
      ],
    },
  ];

  const filteredFAQ = faqData.filter(
    (item) =>
      item.issue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.cause.toLowerCase().includes(searchTerm.toLowerCase())

    // item?.solution?.toLowerCase.includes(searchTerm.toLowerCase)
  );

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#E8303C] md:text-6xl mb-6 leading-tight">
            Frequently Asked
            <span className="block bg-gradient-to-r from-[#E8303C] to-[#E8303C] bg-clip-text text-transparent">
              Questions
            </span>
          </h1>
          <p className="text-xl text-co-dark-blue max-w-2xl mx-auto">
            Everything you need to know about our product. Can't find what
            you're looking for?
            <span className="text-co-red font-semibold">
              {" "}
              Chat with our team
            </span>
            .
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
            <Search className="w-5 h-5 text-co-red" />
          </div>
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-co-red rounded-2xl text-co-red placeholder-co-red focus:outline-none focus:ring-2 focus:ring-co-dark-blue focus:border-transparent transition-all duration-300"
          />
        </div>

        {/* FAQ Items */}
        <div className="columns-1 md:columns-3 gap-4 space-y-4">
          {filteredFAQ.map((item, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-sm border border-co-red rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/15 hover:border-co-dark-blue ${
                openIndex === index
                  ? "!shadow-2xl bg-co-dark-blue  border-co-dark-blue text-white shadow-purple-500/20"
                  : ""
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left focus:outline-none group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="text-lg font-semibold text-black group-hover:text-co-dark-blue transition-colors duration-300">
                        {item.issue}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-co-dark-blue transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="ml-4 p-4 bg-white/5  border-l-4 border-co-red">
                    <p className="text-co-red">Cause:</p>
                    <p className="text-black leading-relaxed">{item.cause}</p>
                  </div>
                  <div className="ml-4 p-4 bg-white/5  border-l-4 border-co-red">
                    <p className="text-co-red">Solution:</p>
                    <p className="text-black leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQ.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No results found
            </h3>
            <p className="text-blue-200">
              Try adjusting your search terms or browse all questions above.
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-co-red to-co-blue rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Still have questions?
            </h3>
            <p className="text-white/90 mb-6">
              Our team is here to help you succeed. Get in touch and we'll
              respond within minutes.
            </p>
            <button
              onClick={() => router.push("/contact-us")}
              className="bg-white text-purple-900 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
