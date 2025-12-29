"use client";

import React, { useRef, useState, useEffect } from "react";
import PagesBanner from "../../components/PagesBanner/PagesBanner";
import { useRouter } from "next/navigation";
import { BookOpen, X, DownloadIcon, ExternalLink, FileText, Video } from "lucide-react";

const bookOptions = [
  {
    href: "/Comprehensive Technical Guide.pdf",
    title: "English",
    description: "Download our comprehensive guide for powder coating techniques and best practices.",
    colorClass: "amber",
    bgGradient: "from-amber-50 to-amber-100/50",
    borderColor: "border-amber-200/50 hover:border-amber-300",
    iconBg: "bg-amber-500 group-hover:bg-amber-600",
    titleColor: "text-amber-900 group-hover:text-amber-700",
    linkColor: "text-amber-600",
  },
  {
    href: "/Comprehensive Technical Guide.pdf",
    title: "Arabic",
    description: "Download our comprehensive guide for powder coating techniques and best practices.",
    colorClass: "red",
    bgGradient: "from-red-50 to-red-100/50",
    borderColor: "border-red-200/50 hover:border-red-300",
    iconBg: "bg-red-500 group-hover:bg-red-600",
    titleColor: "text-red-900 group-hover:text-red-700",
    linkColor: "text-red-600",
  },
  {
    href: "/BOOKCOATECH.pdf",
    title: "French",
    description: "Advanced troubleshooting for powder coating issues and solutions.",
    colorClass: "blue",
    bgGradient: "from-blue-50 to-blue-100/50",
    borderColor: "border-blue-200/50 hover:border-blue-300",
    iconBg: "bg-blue-500 group-hover:bg-blue-600",
    titleColor: "text-blue-900 group-hover:text-blue-700",
    linkColor: "text-blue-600",
  },
];

const Section = ({ icon, title, children, className = "" }) => (
  <section
    className={`mb-12 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 transition-all duration-700 hover:shadow-2xl hover:bg-white/90 hover:scale-[1.02] animate-fade-in ${className}`}
  >
    <div className="flex items-center gap-4 mb-8">
      <div className="p-4 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-2xl shadow-lg transform hover:rotate-3 transition-transform duration-300">
        {React.cloneElement(icon, { className: "w-7 h-7 text-white" })}
      </div>
      <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-900 via-red-800 to-red-700 bg-clip-text text-transparent tracking-tight">
        {title}
      </h2>
    </div>
    <div className="pl-2 md:pl-6">{children}</div>
  </section>
);

/** Read a non-HttpOnly token from localStorage or a readable cookie. */
const getToken = () => {
  if (typeof window === "undefined") return null;
  const ls = localStorage.getItem("user");
  if (ls) return ls;
  const m = document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
};

const filenameFromHeadersOrUrl = (res, fileUrl) => {
  const cd = res.headers.get("content-disposition") || "";
  const utfName = cd.match(/filename\*=UTF-8''([^;]+)/)?.[1];
  if (utfName) return decodeURIComponent(utfName);
  const plain = cd.match(/filename="?([^"]+)"?/)?.[1];
  if (plain) return plain;
  try {
    const u = new URL(fileUrl, window.location.origin);
    return decodeURIComponent(u.pathname.split("/").pop() || "download");
  } catch {
    return fileUrl.split("/").pop() || "download";
  }
};

const PowderCoatingPage = () => {
  const router = useRouter();
  const popupRef = useRef(null);
  const buttonRef = useRef(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const token = getToken();
    console.log(token);
    setIsLoggedIn(!!token);

    // Auto-resume a pending download after returning from /login
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      const direct = url.searchParams.get("download");
      const pending = sessionStorage.getItem("pendingDownload");
      const target = direct || pending;

      if (token && target) {
        doDownload(target);
        sessionStorage.removeItem("pendingDownload");
        url.searchParams.delete("download");
        window.history.replaceState({}, "", url.pathname + (url.searchParams.toString() ? `?${url.searchParams}` : ""));
      }
    }
  }, []);

  const doDownload = async (fileUrl) => {
    const safeUrl = encodeURI(fileUrl);
    try {
      const res = await fetch(safeUrl, { credentials: "include" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const blob = await res.blob();
      const name = filenameFromHeadersOrUrl(res, safeUrl);

      const objectUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(objectUrl);
    } catch (err) {
      // Fallback to native navigation (works for public / same-origin files)
      const a = document.createElement("a");
      a.href = safeUrl;
      a.target = "_self";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };

   const handleDownload = (e, fileUrl) => {
    e.preventDefault();

    if (!isLoggedIn) {
      router.push("/login");
    } else {
      // Create a temporary link and trigger download
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* PagesBanner at the top */}
      <PagesBanner
        textOptions={[
          {
            subtitle: "Advanced Powder Coating Solutions",
            title: "Superior Protection. Exceptional Finish.",
            description:
              "Discover our comprehensive range of powder coating solutions designed for durability, sustainability, and aesthetic excellence.",
          },
        ]}
        showSideNav={true}
        showButtons={true}
        rotateText={false}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <Section icon={<BookOpen />} title="Technical Resources">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center relative">
              <div
                className="group w-full h-[500px] relative block rounded-2xl overflow-hidden transition-all duration-700 ease-out cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    loading="lazy"
                    src="https://api.coatechcoatings.com/wp-content/uploads/2025/04/3.png"
                    style={{ width: "100%", height: "100%", borderRadius: 3 }}
                    alt="Technical Resources"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 text-white p-6 transition-all duration-500 ease-out" />
              </div>

              {/* Small Popup Dropdown */}
              {showPopup && (
                <div
                  ref={popupRef}
                  className="absolute top-[75%] left-0 transform sm:-translate-x-1/2 translate-x-0 mt-2 z-50 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden w-60 animate-in fade-in-0 zoom-in-95 duration-200"
                >
                  {/* Header */}
                  <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-700">Choose Language</h3>
                      <button
                        onClick={() => setShowPopup(false)}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
                      >
                        <X className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="p-2">
                    {bookOptions.map((book, index) => (
                      <a
                        key={index}
                        href={book.href}
                        onClick={(e) => handleDownload(e, book.href)}
                        className="group block p-2 hover:bg-gray-50 rounded-md transition-all duration-200 hover:shadow-sm"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 ${book.iconBg} rounded-md transition-colors duration-300`}>
                            <FileText className="w-3 h-3 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-800 text-[11px] sm:text-sm">{book.title}</h4>
                          </div>
                          <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all duration-300" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              ref={buttonRef}
              onClick={() => setShowPopup((s) => !s)}
              className="border-[2px] border-red-600 flex items-center gap-2 mx-auto mt-4 hover:bg-red-700 hover:text-white text-red-600 px-8 py-4 w-fit rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <DownloadIcon />
              <span>Download</span>
            </button>
          </div>
        </Section>

        <Section icon={<Video className="w-6 h-6 text-red-900" />} title="Training Video">
          <div className="relative w-full" style={{ paddingTop: "56.25%" /* 16:9 Aspect Ratio */ }}>
            <video
              src="http://api.coatechcoatings.com/coatech.mp4"
              title="Powder Coating Certification Training"
              controls
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
            ></video>
          </div>
        </Section>
      </div>
    </div>
  );
};

export default PowderCoatingPage;
