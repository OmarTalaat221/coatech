"use client";

import React, { useState } from "react";
import { ChevronRight, Building2, Wrench, Car, Zap } from "lucide-react";
import PagesBanner from "../../components/PagesBanner/PagesBanner";
// import image1 from "/images/2 (1).png";
// import image2 from "/images/2 (1).png";
// import image3 from "/images/2 (1).png";
// import image4 from "images/2 (1).png";

const Innovation_market = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const markets = [
    {
      id: 1,
      title: "AGRICULTURAL & CONSTRUCTION",
      color: "from-green-600 to-emerald-700",
      icon: <Building2 className="w-8 h-8" />,
      image: "images/1 (1).png",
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
      image: "images/2 (1).png",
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
      icon: <Building2 className="w-8 h-8" />,
      image: "images/4 (1).png",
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
      image: "images/6.png",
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
      icon: "Zap",
      image: "images/7.png",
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
      icon: "Settings",
      image: "images/8.png",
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
      icon: "Wind",
      image: "images/9.png",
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
      icon: "Wrench",
      image: "images/10.png",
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
      icon: "Leaf",
      image: "images/11.png",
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
      image: "images/12.png",
      icon: "Package",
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

      {/* Markets Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {markets.map((market) => (
            <div
              key={market.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredCard(market.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={market.image}
                  alt={market.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${market.color} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}
                ></div>

                {/* Header Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      {market.icon}
                    </div>
                    <ChevronRight
                      className={`w-6 h-6 text-white transition-transform duration-300 ${
                        hoveredCard === market.id ? "translate-x-1" : ""
                      }`}
                    />
                  </div>

                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                      {market.title}
                    </h2>
                    <div className="w-16 h-1 bg-white/50 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {market.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      style={{
                        animationDelay: `${index * 50}ms`,
                        animation:
                          hoveredCard === market.id
                            ? "fadeInUp 0.4s ease-out forwards"
                            : "",
                      }}
                    >
                      <div
                        className={`w-2 h-2 rounded-full bg-gradient-to-r ${market.color} flex-shrink-0`}
                      ></div>
                      <span className="text-gray-700 text-sm font-medium leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                {/* <div className="mt-6 pt-4 border-t border-gray-100">
                  <button
                    className={`w-full px-4 py-3 bg-gradient-to-r ${market.color} text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2`}
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Explore Our Solutions?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Discover how our expertise across these diverse markets can help
            drive your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.open("https://qoutes.coatechcoatings.com")}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => router.push("/contact-us")}
              className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold rounded-xl transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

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
      `}</style>
    </div>
  );
};

export default Innovation_market;
