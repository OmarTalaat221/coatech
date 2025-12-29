import React from "react";
import { Building2, Shield, Sparkles, ChevronRight } from "lucide-react";

const Page = () => {
  const autoParts = [
    "Primers",
    "Wheels",
    "Bumpers",
    "Window trims",
    "Door handles",
    "Windshield wipers",
    "Steering wheels",
    "Radiators",
    "Suspension systems",
    "Oil/air filters",
    "Shock absorbers",
    "Valve covers",
    "Brake assemblies",
    "Luggage racks",
    "Mirror brackets",
    "Ashtrays",
    "Truck seat frames",
    "Battery trays",
    "Chassis",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "#0A2347" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
        <div className="relative container mx-auto px-6 py-20">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Automotive
              <span className="block" style={{ color: "#E92F3D" }}>
                Powder Coatings
              </span>
            </h1>
            <div
              className="w-20 h-1 mb-8"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>
            <p className="text-xl text-gray-200 leading-relaxed max-w-3xl">
              Coatech automotive powder coatings can be used on the parts such
              as stabilizer bar, engine block, cushioning spring, windshield
              wiper, fuel tank, seat mechanism, chassis parts, and inner metal
              parts, which play a significant role in vehicle safety.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 rounded-full border border-white/10"></div>
        <div
          className="absolute bottom-10 right-20 w-20 h-20 rounded-full"
          style={{ backgroundColor: "#E92F3D", opacity: 0.1 }}
        ></div>
      </div>

      {/* Coating Classes Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center">
            <div className="w-full h-[450px] mx-auto">
              <img
                className="w-full h-full object-contain rounded-md"
                src="https://res.cloudinary.com/dkc5klynm/image/upload/v1753879047/Automotive_zvjahg.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20" style={{ backgroundColor: "#0A2347" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-8 leading-tight">
                Automotive Applications
                <span style={{ color: "#E92F3D" }}> for Vehicle Safety</span>
              </h2>

              <p className="text-xl md:hidden block text-gray-300 mb-12 leading-relaxed">
                Being produced based on customers' requests and needs, the
                automotive powder coatings of Coatech stand out thanks to their
                corrosion resistance. Thus, the automotive industry's leading
                companies also prefer Coatech's different automotive powder
                coatings, which are being used in vehicles for numerous parts.
              </p>

              <div className="grid grid-cols-1 gap-4">
                {autoParts.map((app, index) => (
                  <div
                    key={index}
                    className="flex items-center group cursor-pointer"
                  >
                    <div
                      className="w-3 h-3 rounded-full mr-4 transition-all duration-300"
                      style={{ backgroundColor: "#E92F3D" }}
                    ></div>
                    <span className="text-white text-lg group-hover:text-gray-300 transition-colors duration-300 flex-1">
                      {app}
                    </span>
                    <ChevronRight className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <p className="text-xl md:block hidden text-gray-300 mb-12 leading-relaxed">
                Being produced based on customers' requests and needs, the
                automotive powder coatings of Coatech stand out thanks to their
                corrosion resistance. Thus, the automotive industry's leading
                companies also prefer Coatech's different automotive powder
                coatings, which are being used in vehicles for numerous parts.
              </p>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Corrosion Resistance
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Our automotive powder coatings can be used on critical
                    vehicle safety components such as stabilizer bar, engine
                    block, cushioning spring, windshield wiper, fuel tank, seat
                    mechanism, chassis parts, and inner metal parts.
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border-2 border-white/20"></div>
              <div
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full"
                style={{ backgroundColor: "#E92F3D", opacity: 0.2 }}
              ></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
