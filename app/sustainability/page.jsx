"use client";
import React from "react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import { Leaf, RefreshCw, Zap, Globe, Settings, Star } from "lucide-react";

const Section = ({ icon, title, children, className = "" }) => (
  <section
    className={`mb-16 bg-white rounded-2xl shadow-2xl p-8 transition-all duration-500 hover:shadow-3xl animate-slide-in ${className}`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 bg-gradient-to-br from-red-200 to-red-300 rounded-full">
        {icon}
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-red-900 tracking-tight drop-shadow-lg">
        {title}
      </h2>
    </div>
    <div className="pl-2 md:pl-8">{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className="list-none pl-6 space-y-4 text-gray-600">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3 group">
        <Star className="w-5 h-5 text-red-500 mt-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="transition-colors duration-300 group-hover:text-red-800 font-medium">
          {item}
        </span>
      </li>
    ))}
  </ul>
);

const SustainabilityPage = () => {
  const bannerText = [
    {
      subtitle: "Sustainability in Powder Coating",
      title: "Eco-Friendly Finishing for a Sustainable Tomorrow",
      description:
        "Explore how our powder coating innovations reduce environmental impact, champion sustainability, and lead the industry with eco-conscious solutions.",
    },
  ];
  const breadcrumbs = [{ label: "Sustainability", href: "" }];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-red-100 min-h-screen">
      <PagesBanner
        textOptions={bannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/sustainability-banner.jpg"
        className="bg-gradient-to-b from-red-900 to-red-800 text-white py-16"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 1. Why Sustainability Matters */}
        <Section
          icon={<Leaf className="w-10 h-10 text-red-600" />}
          title="1. Why Sustainability Matters in Powder Coating"
        >
          <p className="mb-6 text-gray-600 text-lg leading-relaxed font-medium">
            Powder coating is an environmentally friendly alternative to
            traditional liquid painting, eliminating volatile organic compounds
            (VOCs) and hazardous air pollutants. Since its introduction in the
            1960s, it has captured over 15% of the industrial finishing market,
            driven by its sustainability, durability, and compliance with
            environmental regulations.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-300 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-opacity-95">
              <h3 className="font-bold text-red-900 text-xl mb-4">
                Key Environmental Benefits
              </h3>
              <List
                items={[
                  "Zero VOC Emissions: No harmful pollutants during application.",
                  "Minimal Waste: Overspray is reclaimed, reducing material loss.",
                  "Energy-Saving Processes: Efficient curing lowers energy use.",
                  "Durable Finishes: Reduces need for frequent recoating.",
                  "Versatile Applications: Eco-friendly solutions for automotive, furniture, and more.",
                ]}
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg border-l-4 border-red-200 transition-transform duration-300 hover:scale-[1.02] bg-opacity-95">
                <Globe className="w-6 h-6 text-red-600" />
                <span className="text-gray-700 font-medium">
                  Meets global environmental standards
                </span>
              </div>
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg border-l-4 border-red-200 transition-transform duration-300 hover:scale-[1.02] bg-opacity-95">
                <Star className="w-6 h-6 text-yellow-400" />
                <span className="text-gray-700 font-medium">
                  Trusted for eco-conscious performance
                </span>
              </div>
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg border-l-4 border-red-200 transition-transform duration-300 hover:scale-[1.02] bg-opacity-95">
                <Leaf className="w-6 h-6 text-red-600" />
                <span className="text-gray-700 font-medium">
                  Sustainable from production to finish
                </span>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Bio-Based Powder Coatings */}
        <Section
          icon={<RefreshCw className="w-10 h-10 text-red-700" />}
          title="2. Bio-Based Powder Coatings: Renewable Innovation"
        >
          <p className="mb-6 text-gray-600 leading-relaxed font-medium">
            We’re pioneering bio-based powder coatings, using renewable,
            plant-based resins to replace petroleum-derived components. These
            coatings deliver high-performance durability while significantly
            reducing environmental impact, driving a sustainable future for the
            industry.
          </p>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-300 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-opacity-95">
            <h4 className="font-semibold text-red-900 text-lg mb-4">
              Advantages of Bio-Based Coatings
            </h4>
            <List
              items={[
                "Renewable Resins: Plant-based materials reduce fossil fuel reliance.",
                "Lower Carbon Footprint: Reduced emissions during production.",
                "High Performance: Matches durability of traditional coatings.",
                "Eco-Friendly Disposal: Supports biodegradable recycling options.",
              ]}
            />
          </div>
        </Section>

        {/* 3. Energy-Efficient Curing Technologies */}
        <Section
          icon={<Zap className="w-10 h-10 text-red-600" />}
          title="3. Energy-Efficient Curing Technologies"
        >
          <p className="mb-6 text-gray-600 leading-relaxed font-medium">
            Our advanced curing technologies, including infrared (IR),
            near-infrared (NIR), and ultraviolet (UV) curing, reduce energy
            consumption while maintaining superior coating quality. These
            innovations enable eco-friendly coating of heat-sensitive substrates
            like wood and plastics.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-300 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-opacity-95">
              <h4 className="font-semibold text-red-900 text-lg mb-4">
                Curing Innovations
              </h4>
              <List
                items={[
                  "IR and NIR Curing: Accelerates curing with up to 30% less energy.",
                  "UV Curing: Instant curing for heat-sensitive materials.",
                  "Low-Temperature Powders: Enables coating of wood, MDF, and plastics.",
                ]}
              />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-300 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-opacity-95">
              <h4 className="font-semibold text-red-900 text-lg mb-4">
                Environmental Impact
              </h4>
              <List
                items={[
                  "Reduced Energy Use: Lowers operational carbon footprint.",
                  "Faster Production: Increases efficiency in manufacturing.",
                  "Broader Applications: Eco-friendly options for diverse substrates.",
                ]}
              />
            </div>
          </div>
        </Section>

        {/* 4. Powder Reclamation and Waste Reduction */}
        {/* <Section
          icon={<Settings className="w-10 h-10 text-red-700" />}
          title="4. Powder Reclamation and Waste Reduction"
        >
          <p className="mb-6 text-gray-600 leading-relaxed font-medium">
            Our commitment to zero-waste manufacturing includes advanced
            reclamation systems that recover up to 95% of overspray for reuse.
            Optimized processes minimize material waste, supporting a circular
            economy and sustainable production.
          </p>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-300 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] bg-opacity-95">
            <h4 className="font-semibold text-red-900 text-lg mb-4">
              Waste Reduction Strategies
            </h4>
            <List
              items={[
                "Advanced Recovery Systems: Reclaims overspray for maximum efficiency.",
                "Recyclable Formulations: Powders designed for end-of-life recycling.",
                "Precision Spraying: Reduces excess powder usage.",
                "Closed-Loop Systems: Minimizes waste in production and cleaning.",
              ]}
            />
          </div>
        </Section> */}

        {/* Newsletter Subscription */}
        <div className="mt-16 max-w-xl mx-auto bg-white p-8 rounded-xl shadow-2xl transition-all duration-500 hover:shadow-3xl animate-slide-in">
          <h3 className="text-3xl font-extrabold mb-6 text-center text-red-900 tracking-tight drop-shadow-md">
            Join Our Eco-Friendly Mission
          </h3>
          <div className="space-y-6">
            <div className="relative">
              <input
                type="email"
                name="email"
                id="email"
                placeholder=" "
                required
                className="w-full px-4 py-3 pt-6 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all duration-300 peer text-gray-900 placeholder-transparent"
              />
              <label
                htmlFor="email"
                className="absolute left-4 top-1 text-gray-500 text-sm transition-all duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-sm peer-focus:text-red-600"
              >
                Enter your email
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all duration-300 text-lg flex items-center justify-center hover:scale-[1.02]"
            >
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SustainabilityPage;
