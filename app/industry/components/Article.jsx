import React from "react";
import { ArrowRight } from "lucide-react";

const Article = ({ image, title, excerpt, onReadMore, category = "Blog", date = "Jul 2024" }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col group relative">
      <div className="relative h-56 w-full bg-gray-200 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        {/* Category chip */}
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg uppercase tracking-wide">
          {category}
        </span>
        {/* Date */}
        <span className="absolute bottom-4 left-4 bg-white/80 text-gray-700 text-xs font-medium px-2 py-0.5 rounded shadow">
          {date}
        </span>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2 leading-tight group-hover:text-red-600 transition-colors duration-200">
          {title}
        </h2>
        <p className="text-gray-600 mb-6 flex-1 line-clamp-3">{excerpt}</p>
        <button
          onClick={onReadMore}
          className="mt-auto flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-red-600 text-white font-bold px-6 py-2 rounded-full shadow-lg transition-all duration-200 group"
        >
          Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
};

export default Article; 