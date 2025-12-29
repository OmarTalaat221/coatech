"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronRight,
  Zap,
  Shield,
  Layers,
  Recycle,
  ArrowRight,
  CheckCircle,
  Star,
  Building,
  Sparkles,
  FlaskConical,
} from "lucide-react";
import PagesBanner from "../../components/PagesBanner/PagesBanner";
import { useRouter } from "next/navigation";
import Link from "next/link";
const Technologies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const technologies = [
    {
      id: 4,
      title: "TGIC AND TGIC-FREE POLYESTER",
      subtitle: "Environmentally Conscious",
      color: "from-orange-600 to-red-700",
      icon: <Recycle className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=600&h=400&fit=crop&auto=format",
      description:
        "Coolest's Polyester Coatings provide coating solutions for a wide range of applications and industries.",
      features: [
        "These polyester powder coatings have become an exceptional choice to exceptional color and gloss retention",
        "With great cosmetic cleanability creating high-quality attractive coatings more than the various applications, including general industrial, lawn and garden goods, lighting, street lamps",
      ],
      benefits: [
        "Environmentally friendly formulations",
        "Excellent color and gloss retention",
        "Wide application versatility",
        "High-quality attractive finishes",
      ],
    },
    {
      id: 1,
      title: "Epoxy",
      subtitle: "Superior Performance Coatings",
      color: "from-blue-600 to-indigo-700",
      icon: <Shield className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop&auto=format",
      description:
        "Epoxy powder coatings are the technology of choice for high-performance applications in many challenging and corrosive environments, delivering superior performance results.",
      features: [
        "Outstanding adhesion challenging with spray application and excellent chemical resistance",
        "These coatings incorporate the hardness, UV color retention and other weathering characteristics that are required for decorative and industrial applications",
        "Available in a wide spectrum of glosses and textures",
      ],
      benefits: [
        "Superior durability and chemical resistance",
        "Excellent adhesion properties",
        "Wide range of color and texture options",
        "Cost-effective solution for industrial applications",
      ],
    },
    {
      id: 2,
      title: "HYBRID",
      subtitle: "Best of Both Worlds",
      color: "from-green-600 to-emerald-700",
      icon: <Layers className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop&auto=format",
      description:
        "Hybrid powder coatings combine the mechanical properties of an epoxy, but provide the exterior durability and UV color retention characteristics of a polyester, for both interior and exterior applications.",
      features: [
        "Combines both technologies with exceptional hardness efficiency",
        "Giving you superior adhesion, impact resistance and hardness characteristics",
        "The hybrid powder is by far the most popular choice for many finishers",
      ],
      benefits: [
        "Balanced mechanical and weather properties",
        "Versatile for interior and exterior use",
        "Excellent cost-performance ratio",
        "Popular choice among finishers",
      ],
    },

    {
      id: 5,
      title: "SUPER DURABLE POLYESTERS",
      subtitle: "Extended Performance Excellence",
      color: "from-amber-600 to-yellow-700",
      icon: <Star className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop&auto=format",
      description:
        "Super Durable Polyesters have quickly earned a reputation as the standout performers among polyester powders, offering significantly greater durability than standard polyester coatings.",
      features: [
        "Engineered to retain color and gloss within defined limits for an additional 5 to 10 years compared to conventional polyesters",
        "Superior resistance to humidity and corrosion beyond standard polyester performance",
        "Popular choice for both indoor applications where improved fade resistance is desired and outdoor applications where long-term durability is essential",
      ],
      benefits: [
        "Extended performance life of 5-10 years beyond standard polyesters",
        "Enhanced color and gloss retention",
        "Superior humidity and corrosion resistance",
        "Cost-effective long-term solution",
      ],
    },
    {
      id: 6,
      title: "FLUOROPOLYMERS",
      subtitle: "Architectural Excellence",
      color: "from-cyan-600 to-blue-700",
      icon: <Building className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&auto=format",
      description:
        "Fluoropolymers are highly valued in the architectural industry for their exceptional weathering resistance and unmatched color and gloss retention, ideal for exterior architectural elements.",
      features: [
        "FEVE resins offer outstanding one-coat performance and superior outdoor durability with effective metallic bonding",
        "PVDF coatings provide excellent performance but require primer and have bonding challenges with metallic finishes",
        "Restricted to Certified Applicator programs with warranties of up to 20 years when applied by certified professionals",
      ],
      benefits: [
        "Exceptional weathering resistance",
        "Unmatched color and gloss retention",
        "Excellent corrosion resistance",
        "Up to 20-year warranty coverage",
      ],
    },
    {
      id: 3,
      title: "POLYESTER-URETHANE POWDER COATINGS",
      subtitle: "High-Performance Outdoor & Industrial Protection",
      color: "from-indigo-600 to-purple-700",
      icon: <Zap className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600&h=400&fit=crop&auto=format",
      description:
        "Polyester-urethane powder coatings combine exceptional durability with outstanding weather resistance, delivering excellent UV stability and corrosion protection for long-lasting performance in both outdoor and indoor industrial applications.",
      features: [
        "Superior UV resistance and gloss retention",
        "Long-term corrosion protection",
        "Flexible and compatible with various substrates",
        "Eco-friendly – low VOC, solvent-free",
        "Maintains color and gloss for years",
      ],
      benefits: [
        "Excellent for outdoor and industrial environments",
        "Protects against fading and weathering",
        "Environmentally responsible choice",
        "Ideal balance of decorative and protective performance",
      ],
    },

    {
      id: 8,
      title: "URETHANE POWDER COATINGS",
      subtitle: "Tough, Chemical-Resistant Finishes",
      color: "from-teal-600 to-emerald-700",
      icon: <FlaskConical className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1621905251918-9739f314d5b1?w=600&h=400&fit=crop&auto=format",
      description:
        "Urethane powder coatings deliver maximum mechanical strength, chemical resistance, and long-term performance in aggressive environments, while maintaining excellent adhesion and a smooth finish.",
      features: [
        "Exceptional strength and flexibility",
        "Outstanding resistance to chemicals, moisture, and oils",
        "Superior bonding to multiple substrates",
        "High tear and tensile strength",
        "Good electrical insulation properties",
      ],
      benefits: [
        "Ideal for high-wear or harsh environments",
        "Long-lasting protection and appearance",
        "Resists water, oil, grease, and chemicals",
        "Excellent choice for both functional and decorative applications",
      ],
    },

    {
      id: 7,
      title: "ACRYLIC RESIN POWDER COATINGS",
      subtitle: "Weather-Resistant, High-Gloss, Long-Lasting",
      color: "from-pink-600 to-rose-700",
      icon: <Sparkles className="w-8 h-8" />,
      image:
        "https://images.unsplash.com/photo-1616627895747-3b2a3b6e7e3b?w=600&h=400&fit=crop&auto=format",
      description:
        "Acrylic resin powder coatings are known for their superior weather resistance, remarkable color retention, and high-gloss finish—perfect for premium decorative and architectural applications.",
      features: [
        "Outstanding weatherability & UV stability – resists yellowing and degradation under sunlight",
        "Consistent high-gloss and vibrant appearance – ensures a clean, decorative look",
        "Strong adhesion & film durability – bonds well to metal substrates",
        "Pollution and chemical resistance – protects against environmental contaminants",
        "Eco-friendly formulation – low VOC and solvent-free processing",
      ],
      benefits: [
        "Superior color and gloss retention",
        "Long-lasting decorative appeal",
        "Durable in harsh outdoor environments",
        "Environmentally responsible choice",
      ],
    },
  ];

  // bg-gradient-to-br from-blue-100 via-indigo-100 to-white

  return (
    <div className="min-h-screen  relative overflow-x-hidden">
      {/* PagesBanner at the top */}
      <PagesBanner
        // fillColor="#dbeafe"
        textOptions={[
          {
            subtitle: "Advanced Powder Coating Technologies",
            title: "Innovative. Durable. Sustainable.",
            description:
              "Explore our range of high-performance powder coating technologies designed for every industry.",
          },
        ]}
        showSideNav={false}
        showButtons={false}
        rotateText={false}
      />
      {/* Technologies Grid */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-10 sm:py-14 md:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {technologies.map((tech, index) => (
            <div
              key={tech.id}
              className="relative bg-white/70 backdrop-blur-lg border-2 border-transparent hover:border-[#e8303d] rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 flex flex-col transition-all duration-300 group hover:shadow-3xl min-w-0"
              style={{ minHeight: 340 }}
            >
              {/* Floating Icon */}
              <div
                className={`absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 z-10 p-3 sm:p-4 bg-gradient-to-r ${tech.color} rounded-full shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300`}
              >
                {tech.icon}
              </div>
              <div className="pt-10 sm:pt-12 flex flex-col flex-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-1 text-center tracking-tight">
                  {tech.title}
                </h2>
                <p className="text-base sm:text-lg text-gray-600 font-medium mb-3 sm:mb-4 text-center">
                  {tech.subtitle}
                </p>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 font-normal text-center">
                  {tech.description}
                </p>
                {/* Features */}
                <div className="mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-2" />
                    Key Features
                  </h3>
                  <ul className="space-y-1 sm:space-y-2">
                    {tech.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2 text-gray-700 text-xs sm:text-sm"
                      >
                        <span
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${tech.color} mt-2 flex-shrink-0`}
                        ></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Benefits */}
                <div className="mb-1 sm:mb-2">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2" />
                    Benefits
                  </h3>
                  <ul className="grid grid-cols-1 gap-1 sm:gap-2">
                    {tech.benefits.map((benefit, idx) => (
                      <li
                        key={idx}
                        className="flex items-center space-x-2 text-gray-700 text-xs sm:text-sm"
                      >
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Information Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-16 rounded-t-3xl shadow-2xl relative z-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 drop-shadow-lg">
            Why Choose Our Technologies?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed font-medium">
            Additional coatings products/technologies include epoxy-durable
            polyesters, epoxy-acatolic hybrids, special coatings, such as epoxy
            and thermite.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Quality Assurance",
                desc: "Rigorous testing and quality control",
              },
              {
                title: "Innovation",
                desc: "Cutting-edge technology solutions",
              },
              { title: "Support", desc: "Expert technical assistance" },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center bg-white/10 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 backdrop-blur-md"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-gray-200 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              onClick={() =>
                router.push("/get-quote")
              }
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-[#e8303d] hover:from-blue-700 hover:to-[#e8303d] text-white font-bold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 text-lg tracking-wide group"
            >
              <span className="group-hover:underline">Request Quote</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button
              onClick={() => router.push("/technical-support")}
              className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold rounded-xl transition-all duration-300 shadow-lg text-lg tracking-wide"
            >
              <Link href="/technical-support">Technical Support</Link>
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Technologies;
