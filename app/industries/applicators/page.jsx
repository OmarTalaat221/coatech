import React from "react";
import {
  Building2,
  Shield,
  Sparkles,
  ChevronRight,
  Zap,
  Star,
  Palette,
  Layers,
  Settings,
  Target,
  ArrowRight,
} from "lucide-react";

const Page = () => {
  const applicatorTypes = [
    {
      title: "High Transfer Efficiency",
      subtitle: "Maximum Coverage",
      icon: <Target className="w-12 h-12" />,
      color: "from-yellow-400 to-yellow-500",
      description:
        "Excellent transfer efficiency to keep your powder coating services moving",
    },
    {
      title: "Professional Grade",
      subtitle: "Industrial Applications",
      icon: <Shield className="w-12 h-12" />,
      color: "from-green-500 to-green-600",
      description:
        "Built for demanding industrial environments with consistent performance",
    },
    {
      title: "Easy Application",
      subtitle: "User Friendly",
      icon: <Sparkles className="w-12 h-12" />,
      color: "from-blue-500 to-blue-600",
      description:
        "Designed for easy application whether you're a small shop or large operation",
    },
  ];

  const colorFeatures = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "76,000+ Colors",
      description:
        "Extensive database with thousands of standard colors including blacks, whites, browns, greys, silvers, and bronzes",
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Multiple Standards",
      description:
        "ANSI, Federal Standards, Pantone matches, and full RAL color collection (192 colors)",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Custom Matching",
      description:
        "Quick custom color matching service with samples and technical support",
    },
  ];

  const finishOptions = [
    {
      icon: <Star className="w-6 h-6" />,
      title: "Gloss Levels",
      description: "From flat mattes to high gloss sheens - whatever you need",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Metallic Effects",
      description:
        "Fine shimmery silvers to chunky looks with bonded quality finishes",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Texture Options",
      description: "Fine as confectioners sugar to heavy anti-skid textures",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Special Effects",
      description: "Hammertone, veins, and multi-component effects available",
    },

    {
      icon: <Target className="w-6 h-6" />,
      title: "Custom",
      description:
        "We can create custom color matches – including custom gloss, metallics or special effects, quickly and efficiently.",
    },

    {
      icon: <Palette className="w-6 h-6" />,
      title: "Color Charts",
      description:
        "Range of color charts including Coatech chart, RAL card, architectural card and many more samples.",
    },
  ];

  const applications = [
    { name: "Small Operations", desc: "Perfect for one-man coating shops" },
    { name: "Commercial", desc: "Ideal for medium-scale operations" },
    { name: "Industrial", desc: "Full-size automated coating lines" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "#0A2347" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-32 h-32 rounded-full border border-white/10 animate-pulse"></div>
          <div
            className="absolute bottom-10 right-20 w-20 h-20 rounded-full animate-bounce"
            style={{ backgroundColor: "#E92F3D", opacity: 0.1 }}
          ></div>
          <div className="absolute top-1/2 left-10 w-16 h-16 rounded-full border-2 border-yellow-400/20"></div>
        </div>

        <div className="relative container mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Powder Coating
              <span className="block" style={{ color: "#E92F3D" }}>
                Applicators
              </span>
            </h1>

            <div
              className="w-20 h-1 mb-8 animate-pulse"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>

            <p className="text-xl text-gray-200 leading-relaxed max-w-3xl mb-8">
              At Coatech Coatings we understand that you need flexibility,
              speed, quality powder and easy application when you powder coat.
              That's why with Coatech powder coatings you'll benefit from
              excellent transfer efficiency, dedicated customer service support,
              and powders designed for optimal application performance.
            </p>
          </div>
        </div>
      </div>

      {/* Image Showcase */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10 rounded-3xl blur-xl transform group-hover:scale-105 transition-transform duration-500"></div>
            <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-400 to-red-500">
              <div className="absolute inset-0 bg-black/20"></div>
              <div
                style={{
                  backgroundImage:
                    "url(https://res.cloudinary.com/dkc5klynm/image/upload/v1753879052/Applicators_bol1u1.png)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                className="absolute inset-0 flex items-center justify-center "
              >
                <div className="text-center text-white">
                  <Settings
                    className="w-24 h-24 mx-auto mb-6"
                    style={{ animation: "spin 3s linear infinite" }}
                  />
                  <h3 className="text-xl md:text-3xl font-bold mb-4">
                    Professional Powder Coating Equipment
                  </h3>
                  <p className="text-base md:text-xl text-orange-100">
                    Advanced application technology for superior finishes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Benefits */}
      <section className="py-20 px-6" style={{ backgroundColor: "#0A2347" }}>
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose Coatech for Applications
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
              No matter what size your operation is – a one man coating shop or
              full size automated coating line, and no matter whether you're
              looking for quick turnaround polyesters or high grade
              architectural fluoropolymers, we are ready to support you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {applicatorTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:transform hover:scale-105 transition-all duration-300 border border-white/20 group hover:bg-white/15"
              >
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${type.color} flex items-center justify-center mb-6 group-hover:animate-pulse`}
                >
                  {type.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {type.title}
                </h3>
                <p className="text-red-400 font-semibold mb-4">
                  {type.subtitle}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {type.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">
                  {app.name}
                </h4>
                <p className="text-gray-300">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color & Finish Options */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Colors & Finishes
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              At Coatech we have over 76,000 powder colors in our database, so
              it's safe to say we can probably find the color or effect you
              need. We have thousands of standard colors with every variation in
              shade, texture, and gloss level.
            </p>
          </div>

          {/* Color Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {colorFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Colorful Banner */}
          <div className="relative h-32 rounded-2xl mb-16 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-2xl font-bold mb-2">
                  76,000+ Colors Available
                </h3>
                <p className="text-gray-200">
                  From ocean blues to bright pinks, forest greens to daring
                  oranges and reds
                </p>
              </div>
            </div>
          </div>

          {/* Important Selection Note */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 p-6 rounded-lg mb-16">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="w-6 h-6 text-amber-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-amber-800">
                  Important Product Selection
                </h3>
                <p className="text-amber-700 mt-2">
                  Whatever color you choose, make sure you select a product
                  chemistry suitable for the end use. We have thousands of
                  colors, and many can be made in different product technologies
                  so choose carefully. Simply selecting the color without
                  thinking about what the product needs to do often leads to
                  dissatisfied customers blaming the powder or the applicator.
                  Product selection is just as important as color!
                </p>
              </div>
            </div>
          </div>

          {/* Finish Options Grid */}
          <div className="grid sm:grid-cols-2 justify-center lg:grid-cols-4 gap-6 mb-16">
            {finishOptions.map((option, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                  {option.icon}
                </div>
                <h4 className="font-bold mb-2">{option.title}</h4>
                <p className="text-gray-300 text-sm">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      {/* <section className="py-20 px-6 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Custom Color Matching
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            We understand that sometimes your customer needs a very specific
            shade. That's no problem. We can create custom color matches -
            including custom gloss, metallics or special effects, quickly and
            efficiently. The best way to do it is to send us a color standard or
            physical sample of what you'd like us to match to.
          </p>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              We've Matched Everything
            </h3>
            <p className="text-gray-300 mb-6">
              We've had everything from paint and fabric swatches to metal parts
              and even a sneaker! Our color experts will quickly create a color
              match and send you samples. Talk to us about your custom color
              requirements.
            </p>
            <button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 mx-auto transition-all duration-300 transform hover:scale-105">
              Get Custom Match
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section> */}

      {/* Support & Resources */}
      {/* <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Complete Support System
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our dedicated customer service team is waiting to help you with
                questions, queries and orders. We'll keep things as simple and
                as efficient as possible so that you can focus on delivering a
                high quality powder coated finish.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Color Charts & Brochures
                    </h4>
                    <p className="text-gray-600">
                      Informative materials available to help customers make
                      decisions
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Wall Boards Available
                    </h4>
                    <p className="text-gray-600">
                      Showcase hundreds of powder colors for your customers
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Regular Updates
                    </h4>
                    <p className="text-gray-600">
                      E-blasts with new products, technical advice, colors, and
                      special offers
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <Settings className="w-24 h-24 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">
                    Professional Equipment
                  </h3>
                  <p className="text-orange-100">
                    Quality application tools and support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Page;
