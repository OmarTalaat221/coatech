"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Headphones,
  Wrench,
  AlertTriangle,
  BookOpen,
  Settings,
  Star,
  CheckCircle,
  Search,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  FileText,
  Zap,
  Shield,
  Video,
  Download,
  Loader2,
  Loader,
  ArrowRight,
  Book,
  X,
  DownloadIcon,
} from "lucide-react";
import { Modal, Button } from "antd";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import { useRouter } from "next/navigation";

const Section = ({ icon, title, children, className = "" }) => (
  <section
    className={`mb-12 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 transition-all duration-700 hover:shadow-2xl hover:bg-white/90 hover:scale-[1.02] animate-fade-in ${className}`}
  >
    <div className="flex items-center gap-4 mb-8">
      <div className="p-4 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-2xl shadow-lg transform hover:rotate-3 transition-transform duration-300">
        {React.cloneElement(icon, { className: "w-7 h-7 text-white" })}
      </div>
      <h2 className="text-base sm:text-xl md:text-4xl font-bold bg-gradient-to-r from-red-900 via-red-800 to-red-700 bg-clip-text text-transparent tracking-tight">
        {title}
      </h2>
    </div>
    <div className="pl-2 md:pl-6">{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className="list-none pl-0 space-y-3 text-gray-700">
    {items.map((item, idx) => (
      <li
        key={idx}
        className="flex items-start gap-4 group p-3 rounded-xl hover:bg-red-50/50 transition-all duration-300"
      >
        <div className="p-1 bg-gradient-to-br from-red-100 to-red-200 rounded-full mt-1 group-hover:scale-110 transition-transform duration-300">
          <Star className="w-4 h-4 text-red-600" />
        </div>
        <span className="transition-colors duration-300 group-hover:text-red-900 font-medium leading-relaxed">
          {item}
        </span>
      </li>
    ))}
  </ul>
);

const FAQItem = ({ issue, cause, solution }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-red-100 rounded-2xl p-6 mb-4 bg-gradient-to-r from-white to-red-50/30 hover:shadow-lg transition-all duration-300">
      <button
        className="flex justify-between items-center w-full text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-base md:text-xl font-bold text-red-900 group-hover:text-red-700 transition-colors duration-300">
          {issue}
        </h3>
        <div
          className={`p-2 rounded-full bg-red-100 group-hover:bg-red-200 transition-all duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="w-5 h-5 text-red-600" />
        </div>
      </button>
      {isOpen && (
        <div className="mt-6 space-y-4 animate-fade-in">
          <div className="p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl">
            <p className="text-gray-700">
              <span className="font-bold text-amber-700">Cause:</span> {cause}
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <h4 className="font-bold text-green-800 mb-3">Solutions:</h4>
            <List items={solution} />
          </div>
        </div>
      )}
    </div>
  );
};

const TechnicalSupportPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowPopup(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("user");
    setIsLoggedIn(!!token);
  }, []);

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

  const popupRef = useRef(null);
  const buttonRef = useRef(null);

  const [showPopup, setShowPopup] = useState(false);

  const bookOptions = [
    {
      href: "/Comprehensive Technical Guide.pdf",
      title: "English",
      description:
        "Download our comprehensive guide for powder coating techniques and best practices.",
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
      description:
        "Download our comprehensive guide for powder coating techniques and best practices.",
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
      description:
        "Advanced troubleshooting for powder coating issues and solutions.",
      colorClass: "blue",
      bgGradient: "from-blue-50 to-blue-100/50",
      borderColor: "border-blue-200/50 hover:border-blue-300",
      iconBg: "bg-blue-500 group-hover:bg-blue-600",
      titleColor: "text-blue-900 group-hover:text-blue-700",
      linkColor: "text-blue-600",
    },
  ];

  const faqData = [
    {
      issue: "Chipping",
      cause:
        "Insufficient coating thickness, poor adhesion, mechanical impacts or stress on coated parts.",
      solution: [
        "Ensure the coating is applied to the specified thickness.",
        "Improve adhesion through proper surface preparation.",
        "Use powder formulations designed for high durability.",
      ],
    },
    {
      issue: "Poor Abrasion Resistance",
      cause:
        "Use of non-durable powder coatings, inadequate curing or film thickness.",
      solution: [
        "Choose powders with high abrasion resistance.",
        "Ensure proper curing to achieve maximum hardness and durability.",
      ],
    },
    {
      issue: "Poor Flow",
      cause:
        "Incorrect application techniques, equipment settings, inconsistent powder formulations.",
      solution: [
        "Adjust application techniques and equipment settings.",
        "Use consistent, high-quality powder formulations.",
      ],
    },
    {
      issue: "Fluidization Problems",
      cause:
        "Poor powder quality, environmental conditions, equipment malfunctions.",
      solution: [
        "Use high-quality powder and control environmental conditions.",
        "Regularly maintain and calibrate equipment for optimal performance.",
      ],
    },
    {
      issue: "Plugged Hoses",
      cause:
        "Contamination or moisture in the powder or air supply, improper equipment maintenance.",
      solution: [
        "Ensure air supply is clean and dry.",
        "Clean and maintain equipment to prevent blockages.",
      ],
    },
    {
      issue: "Poor Recoatability",
      cause: "Incompatibility between layers, improper surface preparation.",
      solution: [
        "Use powder coatings that are compatible for multiple layers.",
        "Prepare surfaces adequately before recoating.",
      ],
    },
    {
      issue: "Spitting or Surging",
      cause: "Inconsistent powder feed or air pressure, equipment issues.",
      solution: [
        "Optimize powder feed and air pressure settings.",
        "Regularly inspect and maintain equipment to prevent issues.",
      ],
    },
    {
      issue: "Metallic Appearance Issues",
      cause:
        "Inconsistent application or curing conditions, variations in powder formulations.",
      solution: [
        "Use consistent application techniques and curing conditions.",
        "Select high-quality, consistent metallic powder formulations.",
      ],
    },
    {
      issue: "Penetration Issues",
      cause:
        "Poor electrostatic attraction, airflow, inadequate equipment settings.",
      solution: [
        "Adjust electrostatic settings and airflow for better penetration.",
        "Ensure equipment settings are correct for the application.",
      ],
    },
    {
      issue: "Uneven Film Thickness",
      cause:
        "Inconsistent application techniques, equipment issues, variations in powder delivery rates.",
      solution: [
        "Maintain consistent application techniques and monitor equipment.",
        "Ensure powder delivery rates are consistent for uniform coverage.",
      ],
    },
    {
      issue: "Back Ionization",
      cause:
        "Excess film thickness, improper grounding, incorrect spray distance, high KV settings.",
      solution: [
        "Lower the KV settings to minimize the electrical field strength.",
        "Ensure all hooks and racks are clean and have proper contact.",
        "Maintain an appropriate gun-to-part distance (10-14 inches) to minimize excessive ion current.",
        "Use grounded counter electrodes and current/voltage control to manage charge buildup.",
      ],
    },
    {
      issue: "Poor Adhesion",
      cause:
        "Insufficient surface preparation or contamination, incorrect curing temperatures or times, improper pre-treatment.",
      solution: [
        "Ensure the substrate is properly cleaned and pretreated.",
        "Confirm that the curing process is appropriate for the powder used.",
        "Use proper pretreatment methods such as phosphating or sandblasting to enhance adhesion.",
      ],
    },
    {
      issue: "Poor Corrosion Resistance",
      cause:
        "Inadequate surface preparation, use of non-corrosion-resistant powders.",
      solution: [
        "Select powders designed for corrosion resistance.",
        "Enhance the pretreatment process, including the use of conversion coatings to protect the substrate.",
      ],
    },
    {
      issue: "Color Change (Yellowing)",
      cause: "Overbaking, exposure to high temperatures, UV exposure.",
      solution: [
        "Carefully control curing times and temperatures to avoid overbaking.",
        "Use powders that are stable under UV exposure for outdoor applications.",
      ],
    },
    {
      issue: "Orange Peel Effect",
      cause:
        "Incorrect gun settings, high film thickness, variations in curing conditions, substrate issues.",
      solution: [
        "Optimize spray gun settings to ensure even application.",
        "Maintain consistent film thickness across the surface.",
        "Ensure uniform curing conditions to prevent variations.",
      ],
    },
    {
      issue: "Cratering",
      cause:
        "Contamination on the substrate or in the powder, incompatible powder formulations.",
      solution: [
        "Ensure a contaminant-free environment and clean substrate.",
        "Use powder formulations that are compatible and enhance flow properties.",
      ],
    },
    {
      issue: "Pinholes",
      cause:
        "Trapped air or moisture in the substrate or powder, rapid curing processes.",
      solution: [
        "Preheat parts to release trapped air or moisture before coating.",
        "Allow proper outgassing during the curing process.",
      ],
    },
    {
      issue: "Charging Issues",
      cause:
        "Faulty equipment, poor grounding, incorrect powder delivery rates.",
      solution: [
        "Maintain and test equipment regularly.",
        "Ensure efficient charging and deposition by adjusting powder delivery rates.",
      ],
    },
    {
      issue: "Color Differences",
      cause: "Variations in powder batches, application techniques.",
      solution: [
        "Use powder from the same batch to ensure color consistency.",
        "Implement standardized application procedures to maintain uniformity.",
      ],
    },
    {
      issue: "Gloss Issues",
      cause:
        "Variations in film thickness or curing conditions, substrate irregularities.",
      solution: [
        "Ensure uniform film thickness and curing conditions.",
        "Prepare substrates to ensure they are clean and uniform.",
      ],
    },
  ];

  const filteredFAQs = faqData.filter(
    (faq) =>
      faq.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.cause.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.solution.some((sol) =>
        sol.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-red-50/30 to-red-100/50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-300/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-100/25 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      <PagesBanner
        title="Technical Support"
        description="Get fast, reliable technical support from our experienced team. Whether you need troubleshooting, application advice, or product recommendations, we're here to help you achieve the best results."
        image="https://res.cloudinary.com/dwwmvxxqh/image/upload/v1753381323/WEBb_CARD_1_vsqlsy.png"
        imageAlt="Technical Support"
        imageWidth={1000}
        imageHeight={500}
        imageQuality={80}
        imageFormat="webp"
        imagePosition="center"
        imageBlur={10}
      />

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Resources Section */}
        <Section icon={<BookOpen />} title="Technical Resources">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center relative">
              <div
                // ref={buttonRef}
                // onClick={() => setShowPopup(!showPopup)}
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

                  {/* Overlay gradient that intensifies on hover */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-all duration-500 group-hover:from-black/80" /> */}
                </div>

                {/* Main slide-up content */}
                <div
                  className="absolute inset-x-0 bottom-0 text-white p-6 transition-all duration-500 ease-out"
                  // style={{
                    // background:
                      // "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 70%, transparent 100%)",
                    // backdropFilter: "blur(10px)",
                  // }}
                >
                  {/* <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2 transition-all duration-300">
                      COATECH Technical Books
                    </h3>
                    <p className="text-sm opacity-90">
                      Click to choose your language
                    </p>
                  </div> */}
                </div>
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
                      <h3 className="text-sm font-semibold text-gray-700">
                        Choose Language
                      </h3>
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
                          <div
                            className={`p-1.5 ${book.iconBg} rounded-md transition-colors duration-300`}
                          >
                            <FileText className="w-3 h-3 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-800 text-[11px] sm:text-sm">
                              {book.title}
                            </h4>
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
                onClick={() => setShowPopup(!showPopup)}
            className=" border-[2px] border-red-600 flex items-center gap-2 mx-auto mt-4 hover:bg-red-700 hover:text-white text-red-600  px-8 py-4 w-fit rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <DownloadIcon/>
              <span>Download</span>
            </button>
          </div>
        </Section>

        <Section
          icon={<Video className="w-6 h-6 text-red-900" />}
          title="Training Video"
        >
          <div
            className="relative w-full"
            style={{ paddingTop: "56.25%" /* 16:9 Aspect Ratio */ }}
          >
            <video
              src="http://api.coatechcoatings.com/coatech.mp4"
              title="Powder Coating Certification Training"
              controls
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
            ></video>
          </div>
        </Section>

        {/* AI Assistant Section */}
        <Section icon={<Zap />} title="AI-Powered Support">
          <div className="text-center">
            <div className="inline-block relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src="https://res.cloudinary.com/dwwmvxxqh/image/upload/v1753381323/WEBb_CARD_1_vsqlsy.png"
                alt="AI Assistant Card"
                className="relative w-full max-w-md rounded-2xl shadow-2xl mb-8 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Get instant answers to your powder coating questions with our
              intelligent AI assistant. Available 24/7 to help with
              troubleshooting, recommendations, and technical guidance.
            </p>
            <a
              href="https://ai.coatechcoatings.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              Start AI Chat Support
            </a>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section icon={<AlertTriangle />} title="Frequently Asked Questions">
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl blur-lg opacity-20"></div>
              <div className="relative bg-white rounded-2xl border border-red-200 shadow-lg">
                <input
                  type="text"
                  placeholder="Search through our knowledge base..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full p-4 pl-12 pr-4 text-lg border-0 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-transparent"
                />
                <Search className="w-6 h-6 text-red-500 absolute left-4 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, idx) => (
                <FAQItem
                  key={idx}
                  issue={faq.issue}
                  cause={faq.cause}
                  solution={faq.solution}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-red-400" />
                </div>
                <p className="text-xl text-gray-600">
                  No FAQs found matching your search.
                </p>
                <p className="text-gray-500 mt-2">
                  Try different keywords or browse all FAQs below.
                </p>
              </div>
            )}
          </div>
        </Section>

        {/* Contact Section */}
        <Section icon={<Headphones />} title="Get in Touch">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">
                Message Sent Successfully!
              </h3>
              <p className="text-lg text-green-700">
                Thank you for reaching out. Our technical support team will get
                back to you within 24 hours.
              </p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-bold text-red-900 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-red-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold text-red-900 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-red-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300 bg-white/80 backdrop-blur-sm"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-bold text-red-900 mb-2"
                  >
                    Technical Issue or Question
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full p-4 border-2 border-red-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300 resize-none bg-white/80 backdrop-blur-sm"
                    placeholder="Describe your technical issue or question in detail..."
                  ></textarea>
                </div>
                <div className="text-center">
                  <button
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105"
                  >
                    <Headphones className="w-6 h-6" />
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )}
        </Section>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default TechnicalSupportPage;
