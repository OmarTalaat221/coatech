"use client";
import React from "react";
import { Bot } from "lucide-react";
import { Tooltip } from "antd";
import Link from "next/link";

const QuoteButton = () => {
  return (
    <Tooltip title="Coatech AI Assistant">
      <div className="fixed bottom-[10rem] md:bottom-28 right-6 z-50">
        <Link
          className="ai-button-pulse relative   rounded-full p-2 px-4 shadow-lg bg-co-red text-white transition-all"
          aria-label="AI Assistant"
          href="/get-quote" 
          target="_blank" 
        >
          Get a Quote
        </Link>
      </div>
    </Tooltip>
  );
};

export default QuoteButton;































