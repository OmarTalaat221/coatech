"use client";
import React, { useEffect, useState } from "react";

const CoatechAboutValues = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const values = [
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-far-handshake"
          viewBox="0 0 640 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M519.2 127.9l-47.6-47.6A56.252 56.252 0 0 0 432 64H205.2c-14.8 0-29.1 5.9-39.6 16.3L118 127.9H0v255.7h64c17.6 0 31.8-14.2 31.9-31.7h9.1l84.6 76.4c30.9 25.1 73.8 25.7 105.6 3.8 12.5 10.8 26 15.9 41.1 15.9 18.2 0 35.3-7.4 48.8-24 22.1 8.7 48.2 2.6 64-16.8l26.2-32.3c5.6-6.9 9.1-14.8 10.9-23h57.9c.1 17.5 14.4 31.7 31.9 31.7h64V127.9H519.2zM48 351.6c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16c0 8.9-7.2 16-16 16zm390-6.9l-26.1 32.2c-2.8 3.4-7.8 4-11.3 1.2l-23.9-19.4-30 36.5c-6 7.3-15 4.8-18 2.4l-36.8-31.5-15.6 19.2c-13.9 17.1-39.2 19.7-55.3 6.6l-97.3-88H96V175.8h41.9l61.7-61.6c2-.8 3.7-1.5 5.7-2.3H262l-38.7 35.5c-29.4 26.9-31.1 72.3-4.4 101.3 14.8 16.2 61.2 41.2 101.5 4.4l8.2-7.5 108.2 87.8c3.4 2.8 3.9 7.9 1.2 11.3zm106-40.8h-69.2c-2.3-2.8-4.9-5.4-7.7-7.7l-102.7-83.4 12.5-11.4c6.5-6 7-16.1 1-22.6L367 167.1c-6-6.5-16.1-6.9-22.6-1l-55.2 50.6c-9.5 8.7-25.7 9.4-34.6 0-9.3-9.9-8.5-25.1 1.2-33.9l65.6-60.1c7.4-6.8 17-10.5 27-10.5l83.7-.2c2.1 0 4.1.8 5.5 2.3l61.7 61.6H544v128zm48 47.7c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16c0 8.9-7.2 16-16 16z"></path>
        </svg>
      ),
      title: "Customer Focus",
      description:
        "We build trust by doing the right thing and exceeding customer expectations, enhancing the organization's reputation",
      color: "text-coto-co-red",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-check-square"
          viewBox="0 0 448 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M400 480H48c-26.51 0-48-21.49-48-48V80c0-26.51 21.49-48 48-48h352c26.51 0 48 21.49 48 48v352c0 26.51-21.49 48-48 48zm-204.686-98.059l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.248-16.379-6.249-22.628 0L184 302.745l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.25 16.379 6.25 22.628.001z"></path>
        </svg>
      ),
      title: "Accountability",
      description:
        "We encourage members to take responsibility for their actions and deliver results in an efficient and professional manner.",
      color: "text-co-from-co-blue",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-globe"
          viewBox="0 0 496 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.3c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.6-41.8 8.6-64s-3.1-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"></path>
        </svg>
      ),
      title: "Respect",
      description:
        "We embrace diversity, show empathy, and value different perspectives to foster teamwork and cooperation.",
      color: "text-coto-co-red",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-far-lightbulb"
          viewBox="0 0 352 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M176 80c-52.94 0-96 43.06-96 96 0 8.84 7.16 16 16 16s16-7.16 16-16c0-35.3 28.72-64 64-64 8.84 0 16-7.16 16-16s-7.16-16-16-16zM96.06 459.17c0 3.15.93 6.22 2.68 8.84l24.51 36.84c2.97 4.46 7.97 7.14 13.32 7.14h78.85c5.36 0 10.36-2.68 13.32-7.14l24.51-36.84c1.74-2.62 2.67-5.7 2.68-8.84l.05-43.18H96.02l.04 43.18zM176 0C73.72 0 0 82.97 0 176c0 44.37 16.45 84.85 43.56 115.78 16.64 18.99 42.74 58.8 52.42 92.16v.06h48v-.12c-.01-4.77-.72-9.51-2.15-14.07-5.59-17.81-22.82-64.77-62.17-109.67-20.54-23.43-31.52-53.15-31.61-84.14-.2-73.64 59.67-128 127.95-128 70.58 0 128 57.42 128 128 0 30.97-11.24 60.85-31.65 84.14-39.11 44.61-56.42 91.47-62.1 109.46a47.507 47.507 0 0 0-2.22 14.3v.1h48v-.05c9.68-33.37 35.78-73.18 52.42-92.16C335.55 260.85 352 220.37 352 176 352 78.8 273.2 0 176 0z"></path>
        </svg>
      ),
      title: "Innovation",
      description:
        "We pioneer solutions by leveraging creativity and wisdom, driving opportunities through groundbreaking ideas.",
      color: "text-co-from-co-blue",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-rocket"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M505.12019,19.09375c-1.18945-5.53125-6.65819-11-12.207-12.1875C460.716,0,435.507,0,410.40747,0,307.17523,0,245.26909,55.20312,199.05238,128H94.83772c-16.34763.01562-35.55658,11.875-42.88664,26.48438L2.51562,253.29688A28.4,28.4,0,0,0,0,264a24.00867,24.00867,0,0,0,24.00582,24H127.81618l-22.47457,22.46875c-11.36521,11.36133-12.99607,32.25781,0,45.25L156.24582,406.625c11.15623,11.1875,32.15619,13.15625,45.27726,0l22.47457-22.46875V488a24.00867,24.00867,0,0,0,24.00581,24,28.55934,28.55934,0,0,0,10.707-2.51562l98.72834-49.39063c14.62888-7.29687,26.50776-26.5,26.50776-42.85937V312.79688c72.59753-46.3125,128.03493-108.40626,128.03493-211.09376C512.07526,76.5,512.07526,51.29688,505.12019,19.09375ZM384.04033,168A40,40,0,1,1,424.05,128,40.02322,40.02322,0,0,1,384.04033,168Z"></path>
        </svg>
      ),
      title: "Excellence",
      description:
        "We strive for the highest standards in everything we do, continuously improving and delivering exceptional results.",
      color: "text-coto-co-red",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-globe-americas"
          viewBox="0 0 496 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm82.29 357.6c-3.9 3.88-7.99 7.95-11.31 11.28-2.99 3-5.1 6.7-6.17 10.71-1.51 5.66-2.73 11.38-4.77 16.87l-17.39 46.85c-13.76 3-28 4.69-42.65 4.69v-27.38c1.69-12.62-7.64-36.26-22.63-51.25-6-6-9.37-14.14-9.37-22.63v-32.01c0-11.64-6.27-22.34-16.46-27.97-14.37-7.95-34.81-19.06-48.81-26.11-11.48-5.78-22.1-13.14-31.65-21.75l-.8-.72a114.792 114.792 0 0 1-18.06-20.74c-9.38-13.77-24.66-36.42-34.59-51.14 20.47-45.5 57.36-82.04 103.2-101.89l24.01 12.01C203.48 89.74 216 82.01 216 70.11v-11.3c7.99-1.29 16.12-2.11 24.39-2.42l28.3 28.3c6.25 6.25 6.25 16.38 0 22.63L264 112l-10.34 10.34c-3.12 3.12-3.12 8.19 0 11.31l4.69 4.69c3.12 3.12 3.12 8.19 0 11.31l-8 8a8.008 8.008 0 0 1-5.66 2.34h-8.99c-2.08 0-4.08.81-5.58 2.27l-9.92 9.65a8.008 8.008 0 0 0-1.58 9.31l15.59 31.19c2.66 5.32-1.21 11.58-7.15 11.58h-5.64c-1.93 0-3.79-.7-5.24-1.96l-9.28-8.06a16.017 16.017 0 0 0-15.55-3.1l-31.17 10.39a11.95 11.95 0 0 0-8.17 11.34c0 4.53 2.56 8.66 6.61 10.69l11.08 5.54c9.41 4.71 19.79 7.16 30.31 7.16s22.59 27.29 32 32h66.75c8.49 0 16.62 3.37 22.63 9.37l13.69 13.69a30.503 30.503 0 0 1 8.93 21.57 46.536 46.536 0 0 1-13.72 32.98zM417 274.25c-5.79-1.45-10.84-5-14.15-9.97l-17.98-26.97a23.97 23.97 0 0 1 0-26.62l19.59-29.38c2.32-3.47 5.5-6.29 9.24-8.15l12.98-6.49C440.2 193.59 448 223.87 448 256c0 8.67-.74 17.16-1.82 25.54L417 274.25z"></path>
        </svg>
      ),
      title: "Sustainability",
      description:
        "We are committed to sustainable practices that benefit our customers, communities, and the environment.",
      color: "text-co-from-co-blue",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-users"
          viewBox="0 0 640 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"></path>
        </svg>
      ),
      title: "Teamwork",
      description:
        "We collaborate effectively, support each other, and work together towards common goals and shared success.",
      color: "text-coto-co-red",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="e-font-icon-svg e-fas-undo-alt"
          viewBox="0 0 512 512"
          xmlns="http://www.w3.org/2000/svg"
          style={{ fill: "#0A2347" }}
        >
          <path d="M255.545 8c-66.269.119-126.438 26.233-170.86 68.685L48.971 40.971C33.851 25.851 8 36.559 8 57.941V192c0 13.255 10.745 24 24 24h134.059c21.382 0 32.09-25.851 16.971-40.971l-41.75-41.75c30.864-28.899 70.801-44.907 113.23-45.273 92.398-.798 170.283 73.977 169.484 169.442C423.236 348.009 349.816 424 256 424c-41.127 0-79.997-14.678-110.63-41.556-4.743-4.161-11.906-3.908-16.368.553L89.34 422.659c-4.872 4.872-4.631 12.815.482 17.433C133.798 479.813 192.074 504 256 504c136.966 0 247.999-111.033 248-247.998C504.001 119.193 392.354 7.755 255.545 8z"></path>
        </svg>
      ),
      title: "Adaptability",
      description:
        "We embrace change, learn from experiences, and continuously evolve to meet new challenges and opportunities.",
      color: "text-co-from-co-blue",
    },
  ];

  return (
    <div className="min-h-screen  py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 my-6">
          <div className=" mb-12 p-8 md:p-12 relative overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
            {/* Top accent border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-coto-co-red to-co-from-co-blue"></div>

            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-co-red to-co-dark-blue bg-clip-text mb-6 relative">
                Our Mission
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-coto-co-red rounded-full"></div>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
                We leverage superior technology to contribute to our Customers
                and Society, in a sustainable manner, with innovative Products
                and Services, through a competent workforce, built on a culture
                of Customer Focus, Integrity and Respect.
              </p>
            </div>
          </div>
          {/* Right Content - Enhanced Image Section */}
          <div
            className={`relative transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {/* insert video */}
            <div className="rounded-3xl  overflow-hidden shadow-2xl border-4 border-white bg-white/80 backdrop-blur-md">
              <video
                className="w-full md:h-[400px] object-contain"
                src="https://api.coatechcoatings.com/wp-content/uploads/2024/12/VID-20240704-WA0053.mp4"
                autoPlay
                // loop
                muted
                playsInline
                controls
                // poster="/images/about-poster.jpg"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full opacity-20 animate-bounce"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full opacity-20 animate-pulse"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
          {/* Top accent border */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-co-blue to-co-red"></div>

          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-co-blue to-co-dark-blue bg-clip-text mb-6 relative">
              Our Core Values
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-co-from-co-blue rounded-full"></div>
            </h2>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-gray-50 rounded-xl p-6 text-center hover:bg-white hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 relative overflow-hidden"
              >
                {/* Hover accent line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${
                    value.color === "text-coto-co-red"
                      ? "bg-coto-co-red"
                      : "bg-co-from-co-blue"
                  } transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
                ></div>

                <div className="w-12 !text-co-red h-12 m-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>

                <h3
                  className={`text-xl font-semibold mb-3 ${value.color} group-hover:text-co-dark-blue transition-colors duration-300`}
                >
                  {value.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoatechAboutValues;
