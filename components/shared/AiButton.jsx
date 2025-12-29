"use client";
import React from "react";
import { Bot } from "lucide-react";
import { Tooltip } from "antd";

const AiButton = () => {
  return (
    <Tooltip title="Coatech AI Assistant">
      <div className="fixed bottom-[4.5rem] md:bottom-6 right-6 z-50">
        <button
          className="ai-button-pulse relative bg-[#fff] text-black rounded-full p-4 shadow-lg hover:bg-co-red hover:text-white transition-all"
          aria-label="AI Assistant"
          onClick={() => {
            window.open("https://ai.coatechcoatings.com/", "_blank");
          }}
        >
          <img
            src="https://res.cloudinary.com/dkc5klynm/image/upload/v1754563718/icon_coatech_nqo2xb.png"
            alt=""
            className="object-contain w-[25px] h-[25px]"
          />
        </button>
      </div>
    </Tooltip>
  );
};

export default AiButton;
