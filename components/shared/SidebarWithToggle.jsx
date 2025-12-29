"use client";

import { useState } from "react";
import {
  Headphones,
  Palette,
  FileText,
  ChevronLeft,
  ChevronDown,
  Phone,
} from "lucide-react";

const NavItem = ({ href, label, icon, className, isMobile }) => (
  <a
    href={href}
    className={`group flex ${
      isMobile ? "flex-row items-center gap-2" : "flex-col items-center gap-1"
    } text-gray-700 transition-colors duration-200 rounded-lg p-2 justify-center  ${className}`}
    style={{ textDecoration: "none" }}
  >
    {/* <div className="bg-gray-100 rounded-full text-black p-1 transition-all duration-200 shadow-lg">
      {icon}
    </div> */}
    <span
      className={`text-xs font-semibold ${
        isMobile ? "whitespace-nowrap" : "mt-1 whitespace-nowrap"
      } group-hover:text-white-600`}
      style={
        isMobile
          ? {}
          : { writingMode: "vertical-rl", transform: "rotate(180deg)" }
      }
    >
      {label}
    </span>
  </a>
);

function SidebarWithToggle() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      {/* Desktop Sidebar */}
      <div
        className={`hidden md:flex fixed ${
          isOpen ? "left-0" : "-left-10"
        }  z-[800] w-10 flex-col items-center py-8 gap-1 border-gray-100 transition-all duration-300`}
        style={{
          backgroundColor: "transparent",
          top: "60%",
          transform: "translateY(-50%)",
          height: "auto",
        }}
      >
        <NavItem
          href="/technical-support"
          label="Technical Support"
          className="bg-red-600 !py-6 !px-4  text-white"
          icon={<Headphones className="w-6 h-6" />}
          isMobile={false}
        />
        <NavItem
          href="/contact-us"
          label="Contact Us"
          className="bg-red-600 !py-6 !px-4 text-white"
          icon={<Phone className="w-6 h-6" />}
          isMobile={false}
        />
        <NavItem
          href="/get-quote"
          label="Get a Quote"
          className="bg-red-600 !py-6 !px-4  text-white"
          icon={<FileText className="w-6 h-6" />}
          isMobile={false}
        />
        <button
          onClick={toggleSidebar}
          className="absolute bg-red-600 rounded-r-md p-1 text-white cursor-pointer"
          style={{
            right: "-24px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
          aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        >
          <ChevronLeft
            className={`transition-all duration-300 w-4 h-4 ${
              isOpen ? "" : "rotate-180"
            }`}
          />
        </button>
      </div>

      {/* Mobile Bottom Navigation */}
      <div
        className={`md:hidden fixed bottom-0 left-0 right-0 w-full h-16 z-[800] flex flex-row items-center justify-center gap-2 px-4 bg-white border-t border-gray-200 shadow-lg transition-all duration-300`}
      >
        <NavItem
          href="/technical-support"
          label="Technical Support"
          className="bg-red-600 text-white flex-1 max-w-28 py-4"
          icon={<Headphones className="w-5 h-5" />}
          isMobile={true}
        />
        <NavItem
          href="/contact-us"
          label="Contact Us"
          className="bg-red-600 text-white flex-1 max-w-28 py-4"
          icon={<Phone className="w-5 h-5" />}
          isMobile={true}
        />
        <NavItem
          href="/get-quote"
          label="Get Quote"
          className="bg-red-600 text-white flex-1 max-w-28 py-4"
          icon={<FileText className="w-5 h-5" />}
          isMobile={true}
        />
        {/* <button
          onClick={toggleSidebar}
          className="absolute -top-6 right-4 bg-red-600 rounded-t-md p-1 text-white cursor-pointer"
          aria-label={isOpen ? "Close bottom nav" : "Open bottom nav"}
        >
          <ChevronDown
            className={`transition-all duration-300 w-4 h-4 ${
              isOpen ? "" : "rotate-180"
            }`}
          />
        </button> */}
      </div>
    </div>
  );
}

export default SidebarWithToggle;
