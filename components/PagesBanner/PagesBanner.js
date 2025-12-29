"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
const PagesBanner = ({
  fillColor = "white",
  textOptions = [
    {
      subtitle: "High-Performance Powder Coatings for Every Industry",
      title: "Powerful Protection. Sustainable Innovation",
      description:
        "Advanced coating solutions that deliver superior durability and environmental responsibility.",
    },
    {
      subtitle: "Performance You Can See. Protection You Can Trust.",
      // subtitle: "Advanced Surface Solutions & Technology",
      title: "Innovative Powder Coatings for Every Industry.",
      // title: "Next-Generation Coating Systems",
      description:
        // "Pioneering the future of industrial surface protection with cutting-edge technology.",
        "Built to last, designed for sustainability, and trusted worldwide.",
    },
    {
      subtitle: "Professional Industrial Coating Services",
      title: "Excellence in Every Application",
      description:
        "Delivering premium quality finishes that exceed industry standards and expectations.",
    },
  ],

  showSideNav = true,

  showButtons = true,
  breadcrumbs = [],
  rotateText = true,
}) => {
  const [currentText, setCurrentText] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();
  // Auto-rotate text every 5 seconds if rotateText is true
  useEffect(() => {
    if (!rotateText) return;

    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentText((prev) => (prev + 1) % textOptions.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, [rotateText, textOptions.length]);

  const handleTextChange = (index) => {
    if (index !== currentText) {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentText(index);
        setIsVisible(true);
      }, 500);
    }
  };

  return (
    <div
      className="relative  overflow-hidden"
      style={{
        backgroundImage: "url('/images/banner.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backgroundBlendMode: "overlay",
      }}
    >
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <div className="absolute top-4 left-4 z-30 bg-black/30 px-4 py-2 rounded-lg">
          <div className="flex items-center text-white text-sm">
            <Link href="/" className="hover:text-red-400 transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <span className="mx-2">/</span>
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-red-400 transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-red-400">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-pulse opacity-80`}
            style={{
              width: Math.random() * 8 + 2 + "px",
              height: Math.random() * 8 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              backgroundColor: [
                "#ff6b6b",
                "#4ecdc4",
                "#45b7d1",
                "#96ceb4",
                "#ffeaa7",
                "#dda0dd",
                "#ffa502",
              ][Math.floor(Math.random() * 7)],
              animationDelay: Math.random() * 2 + "s",
              animationDuration: Math.random() * 3 + 2 + "s",
            }}
          />
        ))}
      </div>

      {/* Floating Particles Animation */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={`float-${i}`}
            className="absolute rounded-full animate-bounce opacity-60"
            style={{
              width: Math.random() * 6 + 2 + "px",
              height: Math.random() * 6 + 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              backgroundColor: [
                "#ff6b6b",
                "#4ecdc4",
                "#45b7d1",
                "#96ceb4",
                "#ffeaa7",
                "#dda0dd",
              ][Math.floor(Math.random() * 6)],
              animationDelay: Math.random() * 3 + "s",
              animationDuration: Math.random() * 4 + 3 + "s",
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-orange-900/20"></div>

      {/* Side Navigation */}
      {showSideNav && (
        <div className="fixed left-0 top-1/2 transform -translate-y-1/2 z-20">
          <div className="flex flex-col space-y-4">
            <div
              onClick={() =>
                router.push("/get-quote")
              }
              className="bg-red-600 text-white p-3 -rotate-90 origin-left transform -translate-x-8 translate-y-8"
            >
              <span className="text-sm font-semibold">Get Quote</span>
            </div>
            <div
              onClick={() => router.push("/technical-support")}
              className="bg-red-600 text-white p-3 -rotate-90 origin-left transform -translate-x-8 translate-y-8"
            >
              <span className="text-sm font-semibold">Technical Support</span>
            </div>
            <div
              onClick={() =>
                typeof window != "undefined" &&
                window.open("https://qoutes.coatechcoatings.com", "_blank")
              }
              className="bg-red-600 text-white p-3 -rotate-90 origin-left transform -translate-x-8 translate-y-8"
            >
              <span className="text-sm font-semibold">Shop Online</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center pt-20 px-6">
        <div className="text-center max-w-4xl mx-auto">
          {/* Animated Subtitle */}
          <div
            className={`transition-all duration-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-red-400 text-lg md:text-xl font-medium mb-8 animate-pulse">
              {textOptions[currentText].subtitle}
            </p>
          </div>

          {/* Main Title with Stagger Animation */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              {/* {textOptions[currentText].title.split(" ").map(
                (word, index) => (
                  console.log(word, "word"),
                  (
                    <span
                      key={index}
                      className="inline-block animate-pulse"
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animationDuration: "2s",
                      }}
                    >
                      {}
                    </span>
                  )
                )
              )} */}
              <span
                // key={index}
                className="inline-block animate-pulse"
                style={{
                  // animationDelay: `${index * 0.1}s`,
                  animationDuration: "2s",
                }}
              >
                {textOptions[currentText].title}
              </span>
            </h1>
          </div>

          {/* Description */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              {textOptions[currentText].description}
            </p>
          </div>

          {/* Animated Buttons */}
          {showButtons && (
            <div
              className={`transition-all duration-700 delay-600 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {/* <button onClick={()=>router.push("/color-match")} className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                EXPLORE OUR SERVICES
              </button> */}
                <button
                  onClick={() =>
                   router.push("/get-quote")
                  }
                  className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300"
                >
                  GET QUOTE
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Text Control Buttons */}
        {rotateText && textOptions.length > 1 && (
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-3">
              {textOptions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleTextChange(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentText
                      ? "bg-red-500 scale-125"
                      : "bg-gray-400 hover:bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Floating Particles with Different Colors */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={`floating-${i}`}
            className="absolute animate-float"
            style={{
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animationDelay: Math.random() * 5 + "s",
              animationDuration: Math.random() * 3 + 4 + "s",
            }}
          >
            <div
              className="w-2 h-2 rounded-full opacity-70"
              style={{
                backgroundColor: [
                  "#ff6b6b",
                  "#4ecdc4",
                  "#45b7d1",
                  "#96ceb4",
                  "#ffeaa7",
                  "#dda0dd",
                  "#ffa502",
                ][Math.floor(Math.random() * 7)],
              }}
            />
          </div>
        ))}
      </div>

      <div className="relative z-30">
        <svg
          className="translate-y-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill={fillColor}
            fillOpacity="1"
            d="M0,224L6.2,192C12.3,160,25,96,37,90.7C49.2,85,62,139,74,186.7C86.2,235,98,277,111,256C123.1,235,135,149,148,138.7C160,128,172,192,185,213.3C196.9,235,209,213,222,197.3C233.8,181,246,171,258,149.3C270.8,128,283,96,295,90.7C307.7,85,320,107,332,149.3C344.6,192,357,256,369,261.3C381.5,267,394,213,406,165.3C418.5,117,431,75,443,69.3C455.4,64,468,96,480,117.3C492.3,139,505,149,517,144C529.2,139,542,117,554,128C566.2,139,578,181,591,181.3C603.1,181,615,139,628,138.7C640,139,652,181,665,192C676.9,203,689,181,702,192C713.8,203,726,245,738,256C750.8,267,763,245,775,234.7C787.7,224,800,224,812,218.7C824.6,213,837,203,849,165.3C861.5,128,874,64,886,58.7C898.5,53,911,107,923,144C935.4,181,948,203,960,192C972.3,181,985,139,997,144C1009.2,149,1022,203,1034,192C1046.2,181,1058,107,1071,112C1083.1,117,1095,203,1108,245.3C1120,288,1132,288,1145,266.7C1156.9,245,1169,203,1182,192C1193.8,181,1206,203,1218,192C1230.8,181,1243,139,1255,138.7C1267.7,139,1280,181,1292,181.3C1304.6,181,1317,139,1329,117.3C1341.5,96,1354,96,1366,128C1378.5,160,1391,224,1403,208C1415.4,192,1428,96,1434,48L1440,0L1440,320L1433.8,320C1427.7,320,1415,320,1403,320C1390.8,320,1378,320,1366,320C1353.8,320,1342,320,1329,320C1316.9,320,1305,320,1292,320C1280,320,1268,320,1255,320C1243.1,320,1231,320,1218,320C1206.2,320,1194,320,1182,320C1169.2,320,1157,320,1145,320C1132.3,320,1120,320,1108,320C1095.4,320,1083,320,1071,320C1058.5,320,1046,320,1034,320C1021.5,320,1009,320,997,320C984.6,320,972,320,960,320C947.7,320,935,320,923,320C910.8,320,898,320,886,320C873.8,320,862,320,849,320C836.9,320,825,320,812,320C800,320,788,320,775,320C763.1,320,751,320,738,320C726.2,320,714,320,702,320C689.2,320,677,320,665,320C652.3,320,640,320,628,320C615.4,320,603,320,591,320C578.5,320,566,320,554,320C541.5,320,529,320,517,320C504.6,320,492,320,480,320C467.7,320,455,320,443,320C430.8,320,418,320,406,320C393.8,320,382,320,369,320C356.9,320,345,320,332,320C320,320,308,320,295,320C283.1,320,271,320,258,320C246.2,320,234,320,222,320C209.2,320,197,320,185,320C172.3,320,160,320,148,320C135.4,320,123,320,111,320C98.5,320,86,320,74,320C61.5,320,49,320,37,320C24.6,320,12,320,6,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PagesBanner;
