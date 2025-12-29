"use client";

import React, { useEffect, useRef } from "react";
import {
  ChevronRight,
  Building2,
  Wrench,
  Car,
  Zap,
  Settings,
  Wind,
  Leaf,
  Package,
  Landmark,
} from "lucide-react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
// import image1 from "/images/2 (1).png";
// import image2 from "/images/2 (1).png";
// import image3 from "/images/2 (1).png";
// import image4 from "/images/2 (1).png";

const Innovation_market = () => {
  const markets = [
    {
      id: 1,
      title: "AGRICULTURAL & CONSTRUCTION",
      color: "from-green-600 to-emerald-700",
      icon: <Building2 className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_1.png",
      items: [
        "Grain storage systems",
        "Tractors",
        "Trailers",
        "Cranes",
        "Ploughs",
        "Earth moving equipment",
        "Forklift trucks",
      ],
    },
    {
      id: 2,
      title: "APPLIANCE",
      color: "from-blue-600 to-cyan-700",
      icon: <Zap className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_2.png",
      items: [
        "Gas and electric ranges",
        "Refrigerator doors and shelves",
        "Washing machines and dryers",
        "Freezers",
        "Water heaters",
        "Vacuum cleaners",
        "Kitchen appliances",
        "Microwave ovens",
        "Garbage disposals",
        "Dishwashers",
      ],
    },
    {
      id: 3,
      title: "ARCHITECTURAL",
      color: "from-purple-600 to-indigo-700",
      icon: <Landmark className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_3.png",
      items: [
        "Aluminum doors/windows",
        "Curtain walls",
        "Facades",
        "Shutters and louvers",
        "Bathroom fixtures",
        "Mailboxes",
        "Ornamental Fencing",
        "Aluminum extrusions",
        "Metal gutters",
        "Downspouts",
        "Guard rails",
        "Structural steel",
        "Highway signs",
      ],
    },
    {
      id: 4,
      title: "AUTOMOTIVE & TRANSPORTATION",
      color: "from-red-600 to-rose-700",
      icon: <Car className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_4.png",
      items: [
        "Primers",
        "Wheels",
        "Bumpers",
        "Window trims",
        "Door handles",
        "Windshield wipers",
        "Steering wheels",
        "Radiators",
        "Suspension systems",
        "Oil/Air filters",
        "Shock absorbers",
        "Valve covers",
        "Brake assemblies",
        "Luggage racks",
        "Mirror brackets",
        "Antennas",
        "Truck seat frames",
        "Battery trays",
        "Chassis",
      ],
    },
    {
      id: 5,
      title: "ELECTRICAL",
      color: "from-yellow-600 to-orange-700",
      icon: <Zap className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_5.png",
      items: [
        "Motor windings and housings",
        "Transformers",
        "Switch gears",
        "Electric junction boxes",
        "Electric connectors",
        "Electrical cabinets",
        "Lighting fixtures",
        "Computers",
        "Telecommunications",
      ],
    },
    {
      id: 6,
      title: "FUNCTIONAL",
      color: "from-blue-600 to-cyan-700",
      icon: <Settings className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_6.png",
      items: [
        "Oil, gas and water transmission pipelines",
        "Reinforcing steel bar rebar",
        "Valves",
        "Electric motor windings",
        "Bus bar",
        "Steel pipe",
        "Fire Hydrants",
      ],
    },
    {
      id: 7,
      title: "HVAC",
      color: "from-teal-600 to-green-700",
      icon: <Wind className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_7.png",
      items: [
        "Air conditioning equipment",
        "Heaters",
        "Furnaces",
        "Radiators",
        "Boilers",
        "Ventilation",
      ],
    },
    {
      id: 8,
      title: "GENERAL METAL",
      color: "from-gray-600 to-slate-700",
      icon: <Wrench className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_8.png",
      items: [
        "Playground equipment",
        "Bicycle frames/handlebars",
        "Golf carts & clubs",
        "Ski poles",
        "Exercise equipment",
        "Metal toys & wagons",
        "Fans",
        "Cash accessories",
        "Wheelchairs",
        "Vending/Ice-making machines",
        "Gasoline pumps",
        "Toolboxes",
        "Motorcycles",
        "Mopeds",
        "Fire extinguishers",
        "Satellite dishes",
      ],
    },
    {
      id: 9,
      title: "LAWN & GARDEN",
      color: "from-green-600 to-emerald-700",
      icon: <Leaf className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_9.png",
      items: [
        "Lawn mowers",
        "Fertilizer spreaders",
        "Snow blowers",
        "Barbecue grills",
        "Chainsaws",
        "Garden tools",
        "Wheelbarrows",
        "Edgers",
        "Garden tillers",
        "Snow shovels",
        "Patio furniture",
      ],
    },
    {
      id: 10,
      title: "OTHER",
      color: "from-purple-600 to-pink-700",
      icon: <Package className="w-8 h-8" />,
      image: "/images/TECHNOLOGY_10.png",
      items: ["MDF (medium density fiberboard)", "Plastic", "Glass"],
    },
  ];

  const aboutBannerText = [
    {
      subtitle: "Industries We Serve",
      title: "Markets",
      description:
        "Explore the industries we empower with innovative solutions tailored to their needs.",
    },
  ];

  const breadcrumbs = [{ label: "Market", href: "" }];

  // Scroll reveal logic
  const cardRefs = useRef([]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const revealCards = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
        }
      });
    };
    const observer = new window.IntersectionObserver(revealCards, {
      threshold: 0.15,
    });
    cardRefs.current.forEach((ref) => {
      if (ref) {
        ref.classList.remove("opacity-100", "translate-y-0");
        ref.classList.add("opacity-0", "translate-y-8");
        observer.observe(ref);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-white">
      {/* Header Section */}
      <PagesBanner
        textOptions={aboutBannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/banner.jpg"
      />
      {/* Intro Section */}
      <div className="max-w-3xl mx-auto text-center py-8 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
          Industries & Markets We Serve
        </h2>
        <p className="text-gray-600 text-base md:text-lg">
          Discover the wide range of industries empowered by our innovative
          coating solutions. Each market benefits from tailored expertise and
          advanced technology.
        </p>
      </div>
      {/* Markets List */}
      <div className="max-w-6xl mx-auto flex flex-col gap-10 px-2 sm:px-4 md:px-6 lg:px-8 py-8 pb-12">
        {markets.map((market, idx) => (
          <div
            key={market.id}
            ref={(el) => (cardRefs.current[idx] = el)}
            className={`flex flex-col md:flex-row items-stretch rounded-3xl shadow-2xl overflow-hidden bg-white/70 backdrop-blur-lg border border-gray-200 ${
              idx % 2 === 0
                ? "md:bg-gradient-to-r md:from-white/80 md:to-blue-50/60"
                : "md:bg-gradient-to-r md:from-white/80 md:to-pink-50/60"
            } transition-all duration-700 opacity-0 translate-y-8`}
          >
            {/* Image & Icon */}
            <div className="relative md:w-1/3 w-full min-h-[220px] md:min-h-[320px] flex-shrink-0 flex items-center justify-center overflow-hidden">
              <img
                src={market.image}
                alt={market.title}
                className="absolute inset-0 w-full h-full object-cover scale-105"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${market.color} opacity-80 blur-[2px]`}
              ></div>
              <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
                <div className="p-5 bg-white/40 backdrop-blur-xl border-2 border-white/60 rounded-2xl shadow-lg ring-2 ring-white/30 mb-4 mt-6 md:mt-0">
                  {typeof market.icon === "string" ? null : market.icon}
                </div>
                <h2 className="text-xl md:text-2xl font-extrabold text-white drop-shadow-lg text-center px-2">
                  {market.title}
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-white/70 to-[#e8303d] rounded-full my-2"></div>
              </div>
            </div>
            {/* Content */}
            <div className="flex-1 flex flex-col justify-center p-6 md:p-10">
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">
                    Applications
                  </h3>
                  <div className="flex flex-wrap gap-2 max-h-40 md:max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent pr-2">
                    {market.items.map((item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-slate-100 to-white border border-gray-200 text-gray-700 text-xs md:text-sm font-medium shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* CTA Section */}
      {/* <div className="flex justify-center items-center bg-gradient-to-r from-slate-900 to-slate-800 py-16">
        <div className="max-w-3xl w-full mx-auto text-center px-4 sm:px-6 lg:px-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 drop-shadow-lg">
            Ready to Explore Our Solutions?
          </h2>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed font-medium">
            Discover how our expertise across these diverse markets can help
            drive your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <button onClick={() => typeof window != "undefined" && window.open("https://qoutes.coatechcoatings.com", "_blank")} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-[#e8303d] hover:from-blue-700 hover:to-[#e8303d] text-white font-bold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 text-lg tracking-wide group">
              <span className="group-hover:underline">Get Started</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button onClick={() => router.push("/contact-us")} className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded-xl transition-all duration-300 shadow-lg text-lg tracking-wide">
              Contact Us
            </button>
          </div>
        </div>
      </div> */}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Innovation_market;
