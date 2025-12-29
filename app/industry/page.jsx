"use client";
import React from "react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import {
  CheckCircle,
  Leaf,
  Wrench,
  FlaskConical,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  Settings,
  Award,
  Shield,
  Zap,
  BookOpen,
  Layers,
  Ruler,
  Thermometer,
  RefreshCw,
  CloudRain,
  Star,
  Globe,
  Activity,
} from "lucide-react";

const Section = ({ icon, title, children, className = "" }) => (
  <section
    className={`mb-16 bg-white rounded-2xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl ${className}`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="p-2 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full">
        {icon}
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-blue-900 tracking-tight drop-shadow-sm">
        {title}
      </h2>
    </div>
    <div className="pl-2 md:pl-8">{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className="list-none pl-6 space-y-3 text-gray-600">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3 group">
        <CheckCircle className="w-5 h-5 text-green-500 mt-1 transition-transform duration-300 group-hover:scale-110" />
        <span className="transition-colors duration-300 group-hover:text-blue-700">
          {item}
        </span>
      </li>
    ))}
  </ul>
);

const IndustryInnovationsPage = () => {
  const bannerText = [
    {
      subtitle: "Industry Innovations",
      title: "Powder Coating: Principles, Process & Future",
      description:
        "A comprehensive guide to powder coating technology, best practices, troubleshooting, and the future of sustainable industrial finishing.",
    },
  ];
  const breadcrumbs = [{ label: "Industry", href: "" }];

  return (
    <div className="bg-gray-50 min-h-screen">
      <PagesBanner
        textOptions={bannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        // Use the provided image as the banner background
        backgroundImage="https://coatechpaints.com/wp-content/uploads/2022/03/WhatsApp-Image-2018-04-19-at-9.25.46-AM.jpeg"
        className="bg-gradient-to-b from-blue-900 to-blue-700 text-white py-16"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Add the image prominently at the top of the content, below the banner */}
        <div className="flex justify-center mb-12">
          <img
            src="https://coatechpaints.com/wp-content/uploads/2022/03/WhatsApp-Image-2018-04-19-at-9.25.46-AM.jpeg"
            alt="Powder Coating Industry"
            className="rounded-2xl shadow-xl max-h-[400px] w-full object-cover object-center border-4 border-blue-100"
            style={{ maxWidth: 800 }}
          />
        </div>
        {/* 1. Understanding Powder Coating */}
        <Section
          icon={<BookOpen className="w-10 h-10 text-blue-500" />}
          title="1. Understanding Powder Coating: Principles and Benefits"
        >
          <p className="mb-6 text-gray-600 text-lg leading-relaxed">
            Powder coating is an advanced dry finishing process that provides a
            high-quality, durable, and environmentally friendly alternative to
            traditional liquid painting. Since its introduction in North America
            in the 1960s, it now accounts for over 15% of the industrial
            finishing market due to its superior protection, aesthetics, and
            compliance with environmental regulations.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <h3 className="font-bold text-blue-900 text-xl mb-3">
                Why Powder Coating is the Preferred Choice
              </h3>
              <List
                items={[
                  "Exceptional Durability: Resists impact, moisture, UV rays, and chemicals.",
                  "Environmental Sustainability: No VOCs or hazardous air pollutants.",
                  "Cost Efficiency: Minimal waste and energy-saving processes.",
                  "Versatility: Suitable for automotive, furniture, machinery, and more.",
                  "Customization & Aesthetic Appeal: Unlimited colors, finishes, and textures.",
                ]}
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                <Shield className="w-6 h-6 text-green-500" />
                <span className="text-gray-700">
                  Solvent-free, eco-friendly process
                </span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                <Star className="w-6 h-6 text-yellow-400" />
                <span className="text-gray-700">Superior finish quality</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg transition-transform duration-300 hover:scale-[1.02]">
                <Globe className="w-6 h-6 text-blue-500" />
                <span className="text-gray-700">Global industry adoption</span>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Pretreatment */}
        <Section
          icon={<Wrench className="w-10 h-10 text-blue-600" />}
          title="2. Pretreatment: The Foundation for Long-Lasting Powder Coating"
        >
          <p className="mb-6 text-gray-600 leading-relaxed">
            Pretreatment is crucial for adhesion, corrosion resistance, and
            coating longevity. Proper surface preparation ensures the best
            results.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <h4 className="font-semibold text-blue-900 text-lg mb-3">
                Mechanical Cleaning
              </h4>
              <List
                items={[
                  "Abrasive Blasting: Removes rust, old coatings, and creates adhesion profile.",
                  "Wire Brushing & Hand Sanding: For small/localized areas.",
                  "Vibratory Finishing: Mass-finishing for small parts.",
                ]}
              />
              <h4 className="font-semibold text-blue-900 text-lg mt-6 mb-3">
                Chemical Pretreatment
              </h4>
              <List
                items={[
                  "Alkaline Cleaning: Removes oils and grease.",
                  "Phosphate Coating: For steel, enhances adhesion and corrosion resistance.",
                  "Zirconium Coating: Eco-friendly alternative to phosphate.",
                  "Chromate Conversion: For aluminum, improves corrosion resistance.",
                ]}
              />
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <h4 className="font-semibold text-blue-900 text-lg mb-3">
                Etching & Passivation
              </h4>
              <List
                items={[
                  "Acid Etching: Prepares non-ferrous metals.",
                  "Electropolishing: For stainless steel, smooths and protects.",
                  "Deionized Water Rinse: Prevents mineral deposits.",
                  "High-Pressure Air Drying: Ensures moisture-free surfaces.",
                ]}
              />
            </div>
          </div>
        </Section>

        {/* 3. The Powder Coating Application Process */}
        <Section
          icon={<Zap className="w-10 h-10 text-purple-500" />}
          title="3. The Powder Coating Application Process"
        >
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Application Techniques
            </h4>
            <List
              items={[
                "Electrostatic Spray Deposition (ESD): Most common, high transfer efficiency.",
                "Fluidized Bed Coating: For thick, uniform coatings.",
                "Tribostatic Powder Coating: Uses friction charging for complex shapes.",
              ]}
            />
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Curing and Film Formation
            </h4>
            <List
              items={[
                "Convection Ovens: Traditional hot air.",
                "Infrared (IR) Curing: Rapid, energy-efficient.",
                "Ultraviolet (UV) Curing: For heat-sensitive substrates.",
                "Hybrid Curing: Combines IR and convection.",
              ]}
            />
          </div>
        </Section>

        {/* 4. Advanced Troubleshooting */}
        <Section
          icon={<AlertTriangle className="w-10 h-10 text-orange-500" />}
          title="4. Advanced Troubleshooting: Addressing Complex Coating Defects"
        >
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Edge Coverage Issues
            </h4>
            <p className="mb-3 text-gray-600 leading-relaxed">
              Edges are prone to weak spots due to electrostatic repulsion and
              surface tension. Solutions include:
            </p>
            <List
              items={[
                "Modify part geometry (round edges)",
                "Increase powder deposition on edges",
                "Use edge primers or thick film powders",
                "Double-coating or preheating parts",
                "Optimize grounding and gun positioning",
              ]}
            />
          </div>
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Color Variations & Inconsistent Finish
            </h4>
            <List
              items={[
                "Maintain consistent film thickness",
                "Use controlled powder supply",
                "Clean spray booths between color changes",
                "Optimize oven calibration",
              ]}
            />
          </div>
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Contamination Issues
            </h4>
            <List
              items={[
                "Maintain a clean work environment",
                "Filter and dry compressed air",
                "Properly store and handle powders",
                "Use deionized water in cleaning",
              ]}
            />
          </div>
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Overbaking & Underbaking
            </h4>
            <List
              items={[
                "Verify oven temperature profiles",
                "Follow manufacturer curing schedules",
                "Use consistent loading patterns",
              ]}
            />
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Powder Clumping & Fluidization
            </h4>
            <List
              items={[
                "Store powder in climate-controlled area",
                "Use fluidization beds",
                "Inspect powder for moisture absorption",
              ]}
            />
          </div>
        </Section>

        {/* 5. The Future of Powder Coating */}
        <Section
          icon={<TrendingUp className="w-10 h-10 text-green-500" />}
          title="5. The Future of Powder Coating: Smart Technology, Sustainability, and Industry Trends"
        >
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Emerging Technologies
            </h4>
            <List
              items={[
                "AI-powered application systems",
                "Automated robotics & smart sensors",
                "Self-healing coatings",
                "3D printing & powder coating integration",
              ]}
            />
          </div>
          <div className="mb-6 bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Sustainability Innovations
            </h4>
            <List
              items={[
                "Bio-based powder coatings",
                "Energy-efficient curing (IR, NIR, UV)",
                "Powder reclamation & waste reduction",
              ]}
            />
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
            <h4 className="font-semibold text-blue-900 text-lg mb-3">
              Market Trends
            </h4>
            <List
              items={[
                "Growth in automotive & aerospace sectors",
                "Expansion in architectural applications",
                "Customization & digital printing",
                "Antimicrobial & functional coatings",
              ]}
            />
          </div>
        </Section>
      </div>
    </div>
  );
};

export default IndustryInnovationsPage;
