"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { ChevronLeft, ChevronRight } from "lucide-react";
const TopColors = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="  py-16 px-4 text-center ">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          <span className="border-l-4 border-red-500 pl-2">Top Colors</span>
        </h2>

        <div className="flex justify-end  gap-3 items-center  mx-auto mb-6">
          <button
            ref={prevRef}
            className="!bg-co-dark-blue text-white px-4 py-2 rounded-full shadow -500 hover:text-white transition"
          >
            <ChevronLeft />
          </button>
          <button
            ref={nextRef}
            className="bg-co-dark-blue text-white px-4 py-2 rounded-full shadow  hover:text-white transition"
          >
            <ChevronRight />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination, FreeMode]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onInit={(swiper) => {
            // Assign custom buttons after Swiper is initialized
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }}
          pagination={{ clickable: true }}
          freeMode={true}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4  , slidesPerGroup: 4 },
          }}
          className=" mx-auto !py-10"
        >
          {data.map((color, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-sm mx-auto">
                {/* Product Image Container */}
                <div className="bg-gray-50 p-8 flex items-center justify-center h-64">
                  <div className="relative">
                    {/* Curved product shape */}
                    <img src={color.image} alt="" />
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Maize Yellow – RAL 1006
                  </h3>
                  <p className="text-gray-500 text-sm font-medium">RAL</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Optional: Tailwind-styled custom navigation (override Swiper default buttons) */}
        {/* Custom pagination styles */}
        <style jsx>{`
          :global(.swiper-pagination-bullet) {
            background: gray;
            opacity: 0.5;
          }
          :global(.swiper-pagination-bullet-active) {
            background: #f87171;
            opacity: 1;
          }
        `}</style>
      </div>
    </div>
  );
};

export default TopColors;

const data = [
  {
    title: "RAL 7048 Pearl Mouse Gray",
    category: "Accessories",
    image: "/images/top-colors/tc-1.png",
  },
  {
    title: "Ochre Yellow – RAL 1024",
    category: "RAL",
    image: "/images/top-colors/tc-2.png",
  },
  {
    title: "Maize Yellow – RAL 1006",
    category: "RAL",
    image: "/images/top-colors/tc-3.png",
  },
  {
    title: "Curry – RAL 1027",
    category: "RAL",
    image: "/images/top-colors/tc-4.png",
  },
  {
    title: "Melon Yellow – RAL 1028",
    category: "RAL",
    image: "/images/top-colors/tc-5.png",
  },
  {
    title: "Daffodil Yellow – RAL 1007",
    category: "RAL",
    image: "/images/top-colors/tc-6.png",
  },
  {
    title: "Broom Yellow – RAL 1032",
    category: "RAL",
    image: "/images/top-colors/tc-7.png",
  },
  {
    title: "Lemon Yellow – RAL 1012",
    category: "RAL",
    image: "/images/top-colors/tc-8.png",
  },
  {
    title: "Pure Orange – RAL 2004",
    category: "RAL",
    image: "/images/top-colors/tc-9.png",
  },
  {
    title: "Golden Yellow – RAL 1004",
    category: "RAL",
    image: "/images/top-colors/tc-10.png",
  },
  {
    title: "Dahlia Yellow – RAL 1033",
    category: "RAL",
    image: "/images/top-colors/tc-11.png",
  },
  {
    title: "Saffron Yellow – RAL 1017",
    category: "RAL",
    image: "/images/top-colors/tc-12.png",
  },

  {
    title: "Traffic Yellow – RAL 1023",
    category: "RAL",
    image: "/images/top-colors/tc-13.png",
  },
  {
    title: "Signal Red – RAL 3001",
    category: "RAL",
    image: "/images/top-colors/tc-14.png",
  },
  {
    title: "Rapeseed Yellow – RAL 1021",
    category: "RAL",
    image: "/images/top-colors/tc-15.png",
  },
  {
    title: "Grey Beige – RAL 1019",
    category: "RAL",
    image: "/images/top-colors/tc-16.png",
  },
  {
    title: "Sand Yellow – RAL 1002",
    category: "RAL",
    image: "/images/top-colors/tc-17.png",
  },
  {
    title: "Brown Beige – RAL 1011",
    category: "RAL",
    image: "/images/top-colors/tc-18.png",
  },
  {
    title: "Signal Yellow – RAL 1003",
    category: "RAL",
    image: "/images/top-colors/tc-19.png",
  },
  {
    title: "Zinc Yellow – RAL 1018",
    category: "RAL",
    image: "/images/top-colors/tc-20.png",
  },
];
