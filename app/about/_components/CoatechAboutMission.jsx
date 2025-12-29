"use client";
import React, { useState, useEffect } from "react";
import { Monitor, Headphones, Shield } from "lucide-react";

export default function CoatechAboutMission() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      icon: (
        <div className="w-16 h-20 border-4 border-white rounded-t-lg relative">
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-white rounded-full"></div>
        </div>
      ),
      title: "Applicators",
      description: "Get the perfect applicator for your project.",
    },
    {
      icon: <Monitor className="w-16 h-16" />,
      title: "Diverse",
      description: "With the highest technology in Powder Coating.",
    },
    {
      icon: (
        <div className="w-16 h-16 border-4 border-white rounded-lg relative flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white rounded-full relative">
            <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full"></div>
            <div className="absolute bottom-1 right-1 w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      ),
      title: "Premium Support",
      description: "With the highest technology in Powder Coating.",
    },
  ];

  return (
    <>
      <svg
        className="translate-y-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#0A2347"
          fillOpacity="1"
          d="M0,160L7.1,154.7C14.1,149,28,139,42,154.7C56.5,171,71,213,85,213.3C98.8,213,113,171,127,160C141.2,149,155,171,169,154.7C183.5,139,198,85,212,64C225.9,43,240,53,254,90.7C268.2,128,282,192,296,229.3C310.6,267,325,277,339,250.7C352.9,224,367,160,381,160C395.3,160,409,224,424,218.7C437.6,213,452,139,466,112C480,85,494,107,508,138.7C522.4,171,536,213,551,202.7C564.7,192,579,128,593,128C607.1,128,621,192,635,213.3C649.4,235,664,213,678,202.7C691.8,192,706,192,720,176C734.1,160,748,128,762,112C776.5,96,791,96,805,106.7C818.8,117,833,139,847,149.3C861.2,160,875,160,889,138.7C903.5,117,918,75,932,80C945.9,85,960,139,974,165.3C988.2,192,1002,192,1016,186.7C1030.6,181,1045,171,1059,181.3C1072.9,192,1087,224,1101,234.7C1115.3,245,1129,235,1144,218.7C1157.6,203,1172,181,1186,192C1200,203,1214,245,1228,229.3C1242.4,213,1256,139,1271,112C1284.7,85,1299,107,1313,122.7C1327.1,139,1341,149,1355,154.7C1369.4,160,1384,160,1398,154.7C1411.8,149,1426,139,1433,133.3L1440,128L1440,320L1432.9,320C1425.9,320,1412,320,1398,320C1383.5,320,1369,320,1355,320C1341.2,320,1327,320,1313,320C1298.8,320,1285,320,1271,320C1256.5,320,1242,320,1228,320C1214.1,320,1200,320,1186,320C1171.8,320,1158,320,1144,320C1129.4,320,1115,320,1101,320C1087.1,320,1073,320,1059,320C1044.7,320,1031,320,1016,320C1002.4,320,988,320,974,320C960,320,946,320,932,320C917.6,320,904,320,889,320C875.3,320,861,320,847,320C832.9,320,819,320,805,320C790.6,320,776,320,762,320C748.2,320,734,320,720,320C705.9,320,692,320,678,320C663.5,320,649,320,635,320C621.2,320,607,320,593,320C578.8,320,565,320,551,320C536.5,320,522,320,508,320C494.1,320,480,320,466,320C451.8,320,438,320,424,320C409.4,320,395,320,381,320C367.1,320,353,320,339,320C324.7,320,311,320,296,320C282.4,320,268,320,254,320C240,320,226,320,212,320C197.6,320,184,320,169,320C155.3,320,141,320,127,320C112.9,320,99,320,85,320C70.6,320,56,320,42,320C28.2,320,14,320,7,320L0,320Z"
        ></path>
      </svg>

      <div
        className="relative min-h-[70vh] overflow-hidden"
        style={{ backgroundColor: "#0A2347" }}
      >
        {/* Content */}

        <div className="relative z-10 container mx-auto px-6 ">
          <div className="text-center mb-16">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <p className="text-white text-lg font-medium mb-4 tracking-wide">
                Get to Know Us
              </p>
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-8">
                We craft colors<span style={{ color: "#E92F3D" }}>.</span>
              </h1>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className={`text-center transform transition-all duration-1000 hover:scale-105 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="text-white hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white text-lg leading-relaxed max-w-sm mx-auto">
                  {service.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 flex justify-center">
                  <div
                    className="w-16 h-1 rounded-full opacity-70"
                    style={{
                      backgroundColor:
                        index === 0
                          ? "#E92F3D"
                          : index === 1
                          ? "#00BEEE"
                          : "#E92F3D",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom decorative elements */}
          <div className="flex justify-center mt-20 space-x-4">
            <div
              className="w-3 h-3 rounded-full animate-pulse"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>
            <div
              className="w-3 h-3 rounded-full animate-pulse delay-300"
              style={{ backgroundColor: "#00BEEE" }}
            ></div>
            <div
              className="w-3 h-3 rounded-full animate-pulse delay-600"
              style={{ backgroundColor: "#E92F3D" }}
            ></div>
          </div>
        </div>

        {/* Additional floating paint drops */}
        <div
          className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full animate-bounce"
          style={{ backgroundColor: "#00BEEE", opacity: "0.6" }}
        ></div>
        <div
          className="absolute top-3/4 right-1/4 w-6 h-6 rounded-full animate-pulse"
          style={{ backgroundColor: "#E92F3D", opacity: "0.4" }}
        ></div>
        <div
          className="absolute top-1/2 left-3/4 w-3 h-3 rounded-full animate-bounce delay-500"
          style={{ backgroundColor: "#00BEEE", opacity: "0.7" }}
        ></div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#0A2347"
          fillOpacity="1"
          d="M0,160L7.1,154.7C14.1,149,28,139,42,154.7C56.5,171,71,213,85,213.3C98.8,213,113,171,127,160C141.2,149,155,171,169,154.7C183.5,139,198,85,212,64C225.9,43,240,53,254,90.7C268.2,128,282,192,296,229.3C310.6,267,325,277,339,250.7C352.9,224,367,160,381,160C395.3,160,409,224,424,218.7C437.6,213,452,139,466,112C480,85,494,107,508,138.7C522.4,171,536,213,551,202.7C564.7,192,579,128,593,128C607.1,128,621,192,635,213.3C649.4,235,664,213,678,202.7C691.8,192,706,192,720,176C734.1,160,748,128,762,112C776.5,96,791,96,805,106.7C818.8,117,833,139,847,149.3C861.2,160,875,160,889,138.7C903.5,117,918,75,932,80C945.9,85,960,139,974,165.3C988.2,192,1002,192,1016,186.7C1030.6,181,1045,171,1059,181.3C1072.9,192,1087,224,1101,234.7C1115.3,245,1129,235,1144,218.7C1157.6,203,1172,181,1186,192C1200,203,1214,245,1228,229.3C1242.4,213,1256,139,1271,112C1284.7,85,1299,107,1313,122.7C1327.1,139,1341,149,1355,154.7C1369.4,160,1384,160,1398,154.7C1411.8,149,1426,139,1433,133.3L1440,128L1440,0L1432.9,0C1425.9,0,1412,0,1398,0C1383.5,0,1369,0,1355,0C1341.2,0,1327,0,1313,0C1298.8,0,1285,0,1271,0C1256.5,0,1242,0,1228,0C1214.1,0,1200,0,1186,0C1171.8,0,1158,0,1144,0C1129.4,0,1115,0,1101,0C1087.1,0,1073,0,1059,0C1044.7,0,1031,0,1016,0C1002.4,0,988,0,974,0C960,0,946,0,932,0C917.6,0,904,0,889,0C875.3,0,861,0,847,0C832.9,0,819,0,805,0C790.6,0,776,0,762,0C748.2,0,734,0,720,0C705.9,0,692,0,678,0C663.5,0,649,0,635,0C621.2,0,607,0,593,0C578.8,0,565,0,551,0C536.5,0,522,0,508,0C494.1,0,480,0,466,0C451.8,0,438,0,424,0C409.4,0,395,0,381,0C367.1,0,353,0,339,0C324.7,0,311,0,296,0C282.4,0,268,0,254,0C240,0,226,0,212,0C197.6,0,184,0,169,0C155.3,0,141,0,127,0C112.9,0,99,0,85,0C70.6,0,56,0,42,0C28.2,0,14,0,7,0L0,0Z"
        ></path>
      </svg>
    </>
  );
}
