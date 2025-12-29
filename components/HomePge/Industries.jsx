"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
const industries = [
  {
    name: "ARCHITECTURE",
    icon: "/images/industries/image-1.png",
    color: "bg-blue-800",
    path: "/industries/architecture",
  },
  {
    name: "AUTOMOTIVE",
    icon: "/images/industries/image-2.png",
    color: "bg-blue-400",
    path: "/industries/automotive",
  },
  {
    name: "APPLIANCE",
    icon: "/images/industries/image-3.png",
    color: "bg-green-500",
    path: "/industries/appliances",
  },
  {
    name: "LIGHTING",
    icon: "/images/industries/image-4.png",
    color: "bg-orange-400",
    path: "/industries/lighting",
  },
  {
    name: "APPLICATORS",
    icon: "/images/industries/image-5.png",
    color: "bg-pink-400",
    path: "/industries/applicators",
  },
  {
    name: "HARDWARE",
    icon: "/images/industries/image-6.png",
    color: "bg-purple-700",
    path: "/industries/hardware",
  },
  {
    name: "INDUSTRIAL",
    // icon: "/images/industries/image-6.png",
    icon: "/images/industries/image-7.png",
    color: "bg-teal-500",
    path: "/industries/industrial",
  },
  {
    name: "FURNITURE",
    icon: "/images/industries/image-8.png",
    color: "bg-red-700",
    path: "/industries/furniture",
  },
];

export default function IndustriesSwiper() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const router = useRouter();
  return (
    <div className="bg-[#0a2347] text-white py-16 px-4 text-center ">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold mb-10">
          <span className="border-l-4 border-red-500 pl-2">INDUSTRIES</span>
        </h2>
        {/* 
        <div className="flex justify-end  gap-3 items-center  mx-auto mb-6">
          <button
            ref={prevRef}
            className="bg-white text-black px-4 py-2 rounded-full shadow hover:bg-red-500 hover:text-white transition"
          >
            <ChevronLeft />
          </button>
          <button
            ref={nextRef}
            className="bg-white text-black px-4 py-2 rounded-full shadow hover:bg-red-500 hover:text-white transition"
          >
            <ChevronRight />
          </button>
        </div> */}

        <div className="flex justify-center flex-wrap">
          {industries.map((industry, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className="cursor-pointer"
                onClick={() => router.push(industry.path)}
              >
                <img
                  src={industry.icon}
                  alt={industry.name}
                  className="w-[150px] object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Optional: Tailwind-styled custom navigation (override Swiper default buttons) */}
        {/* Custom pagination styles */}
        <style jsx>{`
          :global(.swiper-pagination-bullet) {
            background: white;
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
}
