import React from "react";
import { Shield, Sparkles, Star } from "lucide-react";

const Page = () => {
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
              Lighting
              <span className="block" style={{ color: "#E92F3D" }}>
                Powder Coatings
              </span>
            </h1>
            <div
              className="w-20 h-1 mb-8"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>
            <p className="text-xl text-gray-200 leading-relaxed max-w-3xl">
              As well as the obvious requirement of providing illumination,
              light fixtures also have to look great. Whether it's traditional,
              modern, industrial, contemporary or country style, the colors,
              patterns, textures and effects that perfectly complement the shape
              and form of the fixture are extremely important.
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

      {/* Image Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center bg-transparent">
            <div className="w-full h-[450px] mx-auto">
              <img
                className="w-full h-full object-contain rounded-2xl "
                src="https://res.cloudinary.com/dkc5klynm/image/upload/v1753879046/Lighting_yta2ud.jpg"
                alt="Coatech Lighting Fixtures with Powder Coating"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 px-6" style={{ backgroundColor: "#0A2347" }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Specialized Solutions for Every Need
          </h3>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Whether you're lighting up hospitals, labs or care facilities with
            anti-microbial capability, making it easy to remove graffiti in
            public spaces with our anti-graffiti product, or need to add extra
            illumination with our high reflective whites - we have the perfect
            coating solution.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-xl font-semibold text-white mb-2">
                Residential
              </h4>
              <p className="text-gray-300">
                Perfect for home lighting fixtures
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold text-white mb-2">
                Commercial
              </h4>
              <p className="text-gray-300">
                Ideal for office and retail spaces
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold text-white mb-2">
                Industrial
              </h4>
              <p className="text-gray-300">Built for demanding environments</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
