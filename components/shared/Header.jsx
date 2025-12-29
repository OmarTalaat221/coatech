"use client";

import React, { useEffect, useState } from "react";
import {
  Search,
  User,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import Link from "next/link";
import { Dropdown, Menu } from "antd";
import { useRouter, usePathname } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showInnovationsMenu, setShowInnovationsMenu] = useState(false);
  const [showColorServicesMenu, setShowColorServicesMenu] = useState(false);

  const pathname = usePathname();

  const isInGroup = (group) => {
    const groups = {
      INNOVATIONS: [
        "/coverage-calculator",
        "/innovation/innovation-market",
        "/technologies",
      ],
      "COLOR SERVICES": ["/color-match", "/industry"],
    };
    return groups[group]?.some((path) => pathname == path);
  };

  const navigationItems = [
    { label: "HOME", active: true, path: "/" },
    { label: "COLOR SERVICES", active: false, path: "/color-match" },
    { label: "SUSTAINABILITY", active: false, path: "/sustainability" },
    { label: "INNOVATIONS", active: false, path: "/innovation" },
    { label: "ABOUT US", active: false, path: "/about" },
    { label: "NEWSLETTER", active: false, path: "/news-letter" },
    { label: "CONTACT US", active: false, path: "/contact-us" },
  ];

  const innovationsMenu = (
    <Menu>
      <Menu.Item key="calculator">
        <Link href="/coverage-calculator">Coverage Calculator</Link>
      </Menu.Item>
      <Menu.Item key="case-studies">
        <Link href="/innovation/innovation-market">Market</Link>
      </Menu.Item>
      <Menu.Item key="technologies">
        <Link href="/technologies">Technologies</Link>
      </Menu.Item>
    </Menu>
  );
  const colorServicesMenu = (
    <Menu>
      <Menu.Item key="color-match">
        <Link href="/color-match">Color Match</Link>
      </Menu.Item>
      <Menu.Item key="industry">
        <Link href="industry">Industry</Link>
      </Menu.Item>
    </Menu>
  );

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div className="bg-slate-900 px-[16px] md:px-[48px] py-2 text-white">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => router.push("/news-letter")}
              className="text-sm hover:text-red-400 transition-colors duration-200 font-medium"
            >
              NEWSLETTER
            </button>
            <button
              onClick={() => router.push("/contact-us")}
              className="text-sm hover:text-red-400 transition-colors duration-200 font-medium"
            >
              CONTACT US
            </button>
          </div>
          <div className="flex items-center space-x-4">
            {/* <div className="hidden sm:flex space-x-3">
              <button className="p-1 hover:bg-slate-700 rounded transition-colors duration-200">
                <Facebook className="w-4 h-4 hover:text-red-400 cursor-pointer transition-colors" />
              </button>
              <button className="p-1 hover:bg-slate-700 rounded transition-colors duration-200">
                <Twitter className="w-4 h-4 hover:text-red-400 cursor-pointer transition-colors" />
              </button>
              <button className="p-1 hover:bg-slate-700 rounded transition-colors duration-200">
                <Instagram className="w-4 h-4 hover:text-red-400 cursor-pointer transition-colors" />
              </button>
              <button className="p-1 hover:bg-slate-700 rounded transition-colors duration-200">
                <Youtube className="w-4 h-4 hover:text-red-400 cursor-pointer transition-colors" />
              </button>
            </div> */}
            <div className="text-sm flex gap-4 lg:flex-row">
              <div
                className="cursor-pointer"
                onClick={() => {
                  window.open("mailto:info@coatechcoatings.com");
                }}
              >
                info@coatechcoatings.com
              </div>
              <div
                className=" cursor-pointer"
                onClick={() => {
                  window.open("tel:+1 (717) 947-3331");
                }}
              >
                +1 (717) 947-3331
              </div>
            </div>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-[1000] bg-slate-800 text-white">
        {/* Top Bar */}

        {/* Main Header */}
        <div>
          <div className="px-[10px] md:px-[48px] py-4">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              {/* Logo */}
              <img
                onClick={() => router.push("/")}
                src="https://api.coatechcoatings.com/wp-content/uploads/2025/01/11.png"
                alt="logo"
                className="h-14 cursor-pointer"
              />

              {/* Search Bar - Hidden on mobile */}
              {/* <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for posts"
                className="w-full px-4 py-2 pl-4 pr-12 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent shadow-sm"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red-500 hover:bg-red-600 p-2 rounded-full transition-colors duration-200 shadow-md">
                <Search className="w-4 h-4 text-white" />
              </button>
            </div>
          </div> */}

              {/* Desktop User Menu */}
              <div className="flex items-center gap-2 ">
                <button
                  onClick={() =>
                    typeof window !== "undefined" &&
                    localStorage.getItem("user")
                      ? router.push("/profile")
                      : router.push("/login")
                  }
                  className="flex items-center space-x-2 hover:bg-slate-700 px-3 py-2 rounded transition-colors duration-200"
                >
                  <User className="w-5 h-5" />
                </button>
                <div
                  className="text-sm cursor-pointer md:flex hidden"
                  onClick={() => router.push("/get-quote")}
                >
                  <span className="text-red-500 font-medium">Quote</span>
                  <span className="ml-1 text-gray-300">list</span>
                </div>

                {/* Mobile Menu Button */}

                <button
                  className="md:hidden p-2 hover:bg-slate-700 rounded transition-colors duration-200"
                  onClick={toggleMobileMenu}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <MenuIcon className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Search Bar */}
            {/* <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for posts"
              className="w-full px-4 py-2 pl-4 pr-12 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent shadow-sm"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-red-500 hover:bg-red-600 p-2 rounded-full transition-colors duration-200 shadow-md">
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>
        </div> */}
          </div>

          {/* Desktop Navigation */}
          <nav className="bg-slate-700 px-[48px] py-3 hidden md:block">
            <div className="max-w-7xl mx-auto">
              <ul className="flex space-x-8">
                {navigationItems.map((item, index) => (
                  <li key={index}>
                    {item.label === "INNOVATIONS" ? (
                      <Dropdown
                        overlay={innovationsMenu}
                        placement="bottomLeft"
                        arrow
                      >
                        <a
                          href={item.path}
                          className={`transition-colors duration-200 font-medium text-[12px] lg:text-[16px] hover:text-red-300 cursor-pointer ${
                            isInGroup(item.label) || pathname == item.path
                              ? "text-red-400"
                              : "text-white"
                          }`}
                          onClick={(e) => e.preventDefault()}
                        >
                          {item.label}
                        </a>
                      </Dropdown>
                    ) : item.label === "COLOR SERVICES" ? (
                      <Dropdown
                        overlay={colorServicesMenu}
                        placement="bottomLeft"
                        arrow
                      >
                        <a
                          href={item.path}
                          className={`transition-colors duration-200 font-medium text-[12px] lg:text-[16px]     hover:text-red-300 cursor-pointer ${
                            isInGroup(item.label) || pathname == item.path
                              ? "text-red-400"
                              : "text-white"
                          }`}
                          onClick={(e) => e.preventDefault()}
                        >
                          {item.label}
                        </a>
                      </Dropdown>
                    ) : (
                      <Link
                        href={item.path}
                        className={`transition-colors duration-200 font-medium text-[12px] lg:text-[16px]   hover:text-red-300 ${
                          pathname == item.path ? "text-red-400" : "text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-slate-700 border-t border-slate-600">
            <div className="px-4 py-2">
              <ul className="space-y-1">
                {navigationItems.map((item, index) => (
                  <li key={index}>
                    {item.label === "INNOVATIONS" ? (
                      <>
                        <button
                          className={`block w-full text-left px-4 py-3 rounded transition-colors duration-200 font-medium hover:bg-slate-600 ${
                            isInGroup(item.label) || pathname == item.path
                              ? "text-red-400 bg-slate-600"
                              : "text-white"
                          }`}
                          onClick={() =>
                            setShowInnovationsMenu((prev) => !prev)
                          }
                        >
                          {item.label}
                        </button>
                        {showInnovationsMenu && (
                          <ul className="pl-6">
                            <li>
                              <Link
                                href="/innovation/innovation-market"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span className="block py-2 text-white hover:text-red-400">
                                  Market
                                </span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/technologies"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span className="block py-2 text-white hover:text-red-400">
                                  Technology
                                </span>
                              </Link>
                            </li>
                          </ul>
                        )}
                      </>
                    ) : item.label === "COLOR SERVICES" ? (
                      <>
                        <button
                          className={`block w-full text-left px-4 py-3 rounded transition-colors duration-200 font-medium hover:bg-slate-600 ${
                            isInGroup(item.label) || pathname == item.path
                              ? "text-red-400 bg-slate-600"
                              : "text-white"
                          }`}
                          onClick={() =>
                            setShowColorServicesMenu((prev) => !prev)
                          }
                        >
                          {item.label}
                        </button>
                        {showColorServicesMenu && (
                          <ul className="pl-6">
                            <li>
                              <Link
                                href="/industry"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span className="block py-2 text-white hover:text-red-400">
                                  Industry
                                </span>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/color-match"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                <span className="block py-2 text-white hover:text-red-400">
                                  Color Match
                                </span>
                              </Link>
                            </li>
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.path}
                        className={`block w-full text-left px-4 py-3 rounded transition-colors duration-200 font-medium hover:bg-slate-600 ${
                          pathname == item.path
                            ? "text-red-400 bg-slate-600"
                            : "text-white"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
