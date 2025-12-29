"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

const NewsLetterCard = ({ image, title }) => {
  return (
    <div className="bg-white rounded-lg  overflow-hidden  shadow-2xl mx-auto hover:shadow-xl transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative h-64 bg-gray-300 overflow-hidden">
        {/* Industrial background simulation */}
        <img
          src={
            image ||
            "https://api.coatechcoatings.com/wp-content/uploads/2024/12/1730468239704-768x432.png"
          }
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6 ">
        <div className="flex flex-col justify-between h-ful">
          <h2 className=" line-clamp-3 text-xl font-bold text-gray-900 mb-4 leading-tight">
            {title || ""}
          </h2>

          <div className="flex items-center justify-between">
            <button className="flex items-center text-gray-700 font-semibold hover:text-yellow-600 transition-colors duration-200 group">
              <span className="mr-2">READ MORE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLetterCard;
