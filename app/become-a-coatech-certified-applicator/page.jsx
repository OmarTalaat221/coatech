"use client";
import React, { useMemo, useState, useEffect, useRef } from "react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import {
  Headphones,
  Wrench,
  AlertTriangle,
  BookOpen,
  Settings,
  Star,
  CheckCircle,
  Search,
  Video,
  Check,
  X,
  Loader,
  Download,
  Award,
  Trophy,
  RotateCcw,
  DownloadIcon,
  FileText,
  ExternalLink,
} from "lucide-react";
import { Progress } from "antd";
import { AsyncImage } from "loadable-image";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import axios from "axios";
import { base_url } from "@/components/base_url/base_url";

const Section = ({ icon, title, children, className = "" }) => (
  <section
    className={`mb-16 bg-white rounded-2xl shadow-2xl p-8 transition-all duration-500 hover:shadow-3xl animate-slide-in ${className}`}
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 bg-gradient-to-br from-red-200 to-red-300 rounded-full">
        {icon}
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-red-900 tracking-tight drop-shadow-lg">
        {title}
      </h2>
    </div>
    <div className="pl-2 md:pl-8">{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className="list-none pl-6 space-y-4 text-gray-600">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-3 group">
        <Star className="w-5 h-5 text-red-500 mt-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="transition-colors duration-300 group-hover:text-red-800 font-medium">
          {item}
        </span>
      </li>
    ))}
  </ul>
);

const FAQItem = ({ issue, cause, solution }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-red-200 py-4">
      <button
        className="flex justify-between items-center w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold text-red-900">{issue}</h3>
        <span
          className={`transform transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg
            className="w-5 h-5 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-600">
          <p>
            <strong>Cause:</strong> {cause}
          </p>
          <List items={solution} />
        </div>
      )}
    </div>
  );
};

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

const CertificationPage = () => {
  const [showPopup, setShowPopup] = useState(false);
  const buttonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const popupRef = useRef(null);
  const [user, setUser] = useState(null);
  const [grade, setGrade] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [answers, setAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showFeedback, setShowFeedback] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [certificateLoading, setCertificateLoading] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [lastScore, setLastScore] = useState(null);
  const [hasCertificate, setHasCertificate] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [certificateName, setCertificateName] = useState("");
  const router = useRouter();

  // Authentication check
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (
        !window.localStorage.getItem("token") ||
        !window.localStorage.getItem("user")
      ) {
        Swal.fire({
          title: "Access Denied",
          text: "You need to be logged in to access the certification page",
          icon: "warning",
          confirmButtonText: "Login Now",
        }).then((result) => {
          router.push("/login");
        });
      } else {
        // Get user data from localStorage
        const userData = JSON.parse(window.localStorage.getItem("user"));
        setUser(userData);

        if (userData) {
          const savedScore = window.localStorage.getItem(
            `quiz_score_${userData.user_id}`
          );
          const savedAttempts = window.localStorage.getItem(
            `quiz_attempts_${userData.user_id}`
          );
          const savedCertificate = window.localStorage.getItem(
            `has_certificate_${userData.user_id}`
          );

          if (savedScore) setLastScore(parseFloat(savedScore));
          if (savedAttempts) setQuizAttempts(parseInt(savedAttempts));
          if (savedCertificate === "true") setHasCertificate(true);
        }

        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }
    }
  }, [router]);

  const bannerText = [
    {
      subtitle: "Powder Coating Certification",
      title: "Test Your Knowledge and Get Certified",
      description:
        "Watch the training video and answer the questions below to earn your powder coating certification. Test your expertise and gain confidence in your skills.",
    },
  ];
  const breadcrumbs = [
    {
      label: "Become a Coatech Certified Applicator",
      href: "",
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
    // ... (other FAQs from previous code, omitted for brevity)
  ];

  const originalQuestions = [
    {
      id: 1,
      question: "Why is grounding essential during the powder coating process?",
      options: [
        {
          value: "A",
          text: "To prevent overheating of metal parts during curing.",
        },
        {
          value: "B",
          text: "To ensure electrostatically charged powder adheres evenly to the surface.",
        },
        { value: "C", text: "To speed up the curing process in the oven." },
      ],
      correct: "B",
    },
    {
      id: 2,
      question: "Which type of powder coating can be reheated and re-melted?",
      options: [
        { value: "A", text: "Thermoplastic powder coatings." },
        { value: "B", text: "Thermoset powder coatings." },
        { value: "C", text: "Polyester powder coatings." },
      ],
      correct: "A",
    },
    {
      id: 3,
      question:
        "What is the primary benefit of using zinc phosphate in surface pretreatment?",
      options: [
        {
          value: "A",
          text: "It enhances adhesion and provides corrosion resistance.",
        },
        { value: "B", text: "It creates a glossy surface finish." },
        { value: "C", text: "It accelerates powder curing." },
      ],
      correct: "A",
    },
    // {
    //   id: 4,
    //   question:
    //     "How can color contamination be prevented during powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "By thoroughly cleaning equipment between color changes.",
    //     },
    //     {
    //       value: "B",
    //       text: "By increasing powder flow to cover previous colors.",
    //     },
    //     { value: "C", text: "By using thicker powder layers." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 5,
    //   question: "What causes the Faraday Cage effect in powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Powder struggles to coat sharp corners and recessed areas.",
    //     },
    //     { value: "B", text: "Incorrect oven curing temperature." },
    //     { value: "C", text: "Poor airflow in the spray booth." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 6,
    //   question:
    //     "Which curing method is most suitable for heat-sensitive materials?",
    //   options: [
    //     { value: "A", text: "UV-curable powder coatings." },
    //     { value: "B", text: "Conventional high-temperature ovens." },
    //     { value: "C", text: "Infrared curing at high temperatures." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 7,
    //   question: "How can poor edge coverage in powder coating be minimized?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "By adjusting spray gun angle and using slower application speed.",
    //     },
    //     { value: "B", text: "By applying extra powder in recessed areas." },
    //     { value: "C", text: "By skipping surface preparation steps." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 8,
    //   question: "What is a common cause of pinholes in powder-coated surfaces?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Outgassing from porous substrates during curing.",
    //     },
    //     { value: "B", text: "Excessive powder application." },
    //     { value: "C", text: "Using powder with large particles." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 9,
    //   question:
    //     "Which factor has the greatest impact on powder transfer efficiency?",
    //   options: [
    //     { value: "A", text: "Proper grounding of parts during application." },
    //     { value: "B", text: "Increasing powder flow rate." },
    //     { value: "C", text: "Using thicker powder coatings." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 10,
    //   question: "What is the main advantage of using a powder recovery system?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "It recycles overspray, reducing material waste and costs.",
    //     },
    //     { value: "B", text: "It increases curing speed." },
    //     { value: "C", text: "It enhances powder adhesion to metal surfaces." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 11,
    //   question:
    //     "What is the ideal humidity condition for powder coating storage?",
    //   options: [
    //     { value: "A", text: "High humidity to maintain powder softness." },
    //     { value: "B", text: "Low humidity to prevent powder clumping." },
    //     { value: "C", text: "Moderate humidity to balance flow and adhesion." },
    //   ],
    //   correct: "B",
    // },
    // {
    //   id: 12,
    //   question: "Which coating is best for exterior durability?",
    //   options: [
    //     { value: "A", text: "Super durable polyester powder coatings." },
    //     { value: "B", text: "Epoxy powder coatings." },
    //     { value: "C", text: "Thermoplastic powder coatings." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 13,
    //   question: "What is the main reason for poor adhesion in powder coating?",
    //   options: [
    //     { value: "A", text: "Improper surface preparation." },
    //     { value: "B", text: "Excessive oven temperature." },
    //     { value: "C", text: "High powder flow rate." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 14,
    //   question: "How does overspray recovery improve operational costs?",
    //   options: [
    //     { value: "A", text: "By reducing material waste." },
    //     { value: "B", text: "By increasing curing time." },
    //     { value: "C", text: "By reducing the need for pretreatment." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 15,
    //   question: "Which pretreatment is best for aluminum substrates?",
    //   options: [
    //     { value: "A", text: "Zinc phosphate." },
    //     { value: "B", text: "Chrome conversion coating." },
    //     { value: "C", text: "Alkaline cleaning." },
    //   ],
    //   correct: "B",
    // },
    // {
    //   id: 16,
    //   question: "What typically causes an orange peel texture?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Incorrect curing temperature or poor powder flow.",
    //     },
    //     { value: "B", text: "Excessive surface pretreatment." },
    //     { value: "C", text: "High humidity during curing." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 17,
    //   question: "What is the benefit of using a dry-off oven?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "It removes moisture from parts before powder coating.",
    //     },
    //     { value: "B", text: "It cures powder coatings." },
    //     { value: "C", text: "It melts powder onto metal surfaces." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 18,
    //   question: "How is film thickness measured in powder coating?",
    //   options: [
    //     { value: "A", text: "Dry film thickness gauge." },
    //     { value: "B", text: "Hardness tester." },
    //     { value: "C", text: "Gloss meter." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 19,
    //   question: "What is the typical curing temperature for powder coatings?",
    //   options: [
    //     { value: "A", text: "160°C to 220°C (320°F to 428°F)." },
    //     { value: "B", text: "80°C to 100°C (176°F to 212°F)." },
    //     { value: "C", text: "300°C to 350°C (572°F to 662°F)." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 20,
    //   question: "What causes powder clumping during application?",
    //   options: [
    //     { value: "A", text: "High humidity in storage." },
    //     { value: "B", text: "Excessive powder flow rate." },
    //     { value: "C", text: "Low oven temperature." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 21,
    //   question: "Which factor can improve transfer efficiency?",
    //   options: [
    //     { value: "A", text: "Proper grounding of parts." },
    //     { value: "B", text: "Increasing powder flow." },
    //     { value: "C", text: "Decreasing spray gun voltage." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 22,
    //   question: "How can sharp edges be coated effectively?",
    //   options: [
    //     { value: "A", text: "By adjusting gun angle and air pressure." },
    //     { value: "B", text: "By spraying at a higher voltage." },
    //     { value: "C", text: "By reducing powder flow rate." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 23,
    //   question: "What defect results from under-curing?",
    //   options: [
    //     { value: "A", text: "Poor adhesion and durability." },
    //     { value: "B", text: "Excessive gloss." },
    //     { value: "C", text: "High edge coverage." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 24,
    //   question: "What is the most energy-efficient curing method?",
    //   options: [
    //     { value: "A", text: "Infrared curing ovens." },
    //     { value: "B", text: "Gas convection ovens." },
    //     { value: "C", text: "High-temperature batch ovens." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 25,
    //   question: "Why is compressed air quality important?",
    //   options: [
    //     { value: "A", text: "Contaminants can cause coating defects." },
    //     { value: "B", text: "It speeds up powder flow." },
    //     { value: "C", text: "It reduces curing time." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 26,
    //   question: "What causes powder coating to sag?",
    //   options: [
    //     { value: "A", text: "Excessive film thickness." },
    //     { value: "B", text: "Low oven temperature." },
    //     { value: "C", text: "Poor grounding." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 27,
    //   question: "What defect is caused by poor pretreatment?",
    //   options: [
    //     { value: "A", text: "Poor adhesion." },
    //     { value: "B", text: "Gloss reduction." },
    //     { value: "C", text: "Higher film thickness." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 28,
    //   question: "Which coating is best for corrosion resistance?",
    //   options: [
    //     { value: "A", text: "Epoxy powder coatings." },
    //     { value: "B", text: "Polyester powder coatings." },
    //     { value: "C", text: "Acrylic powder coatings." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 29,
    //   question: "How can powder coating waste be minimized?",
    //   options: [
    //     { value: "A", text: "Using powder recovery systems." },
    //     { value: "B", text: "Applying thicker layers." },
    //     { value: "C", text: "Skipping pretreatment." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 30,
    //   question: "Which system is best for high-volume production?",
    //   options: [
    //     { value: "A", text: "Conveyorized powder coating systems." },
    //     { value: "B", text: "Batch ovens." },
    //     { value: "C", text: "Manual spray booths." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 31,
    //   question:
    //     "What is the purpose of using a fluidized bed in powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "To evenly distribute powder onto parts using air pressure.",
    //     },
    //     { value: "B", text: "To cure the powder coating faster." },
    //     { value: "C", text: "To store powder coating material." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 32,
    //   question: "Which factor most influences powder flow during application?",
    //   options: [
    //     { value: "A", text: "Ambient humidity and temperature." },
    //     { value: "B", text: "Powder color." },
    //     { value: "C", text: "Curing oven size." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 33,
    //   question: "What happens if the curing temperature is too low?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "The coating will not fully cure, resulting in poor adhesion.",
    //     },
    //     { value: "B", text: "The coating will become too glossy." },
    //     {
    //       value: "C",
    //       text: "The powder will over-fuse, creating a rough surface.",
    //     },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 34,
    //   question:
    //     "What is the best way to prevent pinholes in a powder-coated surface?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Pre-baking porous substrates to remove trapped gases.",
    //     },
    //     { value: "B", text: "Increasing powder thickness." },
    //     { value: "C", text: "Applying powder in multiple coats." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 35,
    //   question: "What role does conveyor speed play in powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "It controls how long parts are exposed to heat for curing.",
    //     },
    //     { value: "B", text: "It increases powder adhesion." },
    //     { value: "C", text: "It prevents color contamination." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 36,
    //   question:
    //     "Which type of powder coating is best for high-impact resistance?",
    //   options: [
    //     { value: "A", text: "Thermoplastic powder coatings." },
    //     { value: "B", text: "Epoxy powder coatings." },
    //     { value: "C", text: "Polyester powder coatings." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 37,
    //   question: "What can lead to poor powder fluidization in the hopper?",
    //   options: [
    //     { value: "A", text: "Moisture contamination in the powder." },
    //     { value: "B", text: "Higher gun voltage." },
    //     { value: "C", text: "Reduced oven temperature." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 38,
    //   question: "How can back-ionization be minimized during powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "By lowering the electrostatic voltage and adjusting spray distance.",
    //     },
    //     { value: "B", text: "By increasing powder flow rate." },
    //     { value: "C", text: "By spraying multiple layers." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 39,
    //   question:
    //     "What is the most common cause of color variation in powder coating?",
    //   options: [
    //     { value: "A", text: "Inconsistent application thickness." },
    //     { value: "B", text: "Using high-temperature curing." },
    //     { value: "C", text: "Excessive air pressure in the spray gun." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 40,
    //   question: "Why is pre-treatment critical for powder coating adhesion?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "It removes oils, rust, and contaminants from the surface.",
    //     },
    //     { value: "B", text: "It adds extra gloss to the coating." },
    //     { value: "C", text: "It reduces curing time." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 41,
    //   question: "What safety measure is critical in powder coating operations?",
    //   options: [
    //     { value: "A", text: "Proper grounding of all equipment." },
    //     { value: "B", text: "Increasing powder flow rate." },
    //     { value: "C", text: "Skipping routine maintenance checks." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 42,
    //   question: "Which coating is most suitable for chemical resistance?",
    //   options: [
    //     { value: "A", text: "Epoxy powder coatings." },
    //     { value: "B", text: "Polyester powder coatings." },
    //     { value: "C", text: "Acrylic powder coatings." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 43,
    //   question: "What does over-curing powder coating typically result in?",
    //   options: [
    //     { value: "A", text: "Discoloration and reduced flexibility." },
    //     { value: "B", text: "Improved adhesion." },
    //     { value: "C", text: "Increased corrosion resistance." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 44,
    //   question: "Which factor influences the gloss level of a powder coating?",
    //   options: [
    //     { value: "A", text: "Powder formulation and curing temperature." },
    //     { value: "B", text: "Spray gun angle." },
    //     { value: "C", text: "Conveyor speed." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 45,
    //   question:
    //     "What problem occurs if powder buildup happens in the spray booth?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Increased risk of contamination and poor finish quality.",
    //     },
    //     { value: "B", text: "Faster curing process." },
    //     { value: "C", text: "Enhanced powder adhesion." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 46,
    //   question: "Which powder coating defect results from oil contamination?",
    //   options: [
    //     { value: "A", text: "Fish eyes or craters in the coating." },
    //     { value: "B", text: "Excessive gloss." },
    //     { value: "C", text: "Pinholes." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 47,
    //   question: "How can faster color changes be achieved in powder coating?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "Using quick-clean spray booths and dedicated spray guns.",
    //     },
    //     { value: "B", text: "Increasing powder flow rate." },
    //     { value: "C", text: "Applying thicker powder layers." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 48,
    //   question:
    //     "What effect does using the wrong nozzle size have on coating quality?",
    //   options: [
    //     { value: "A", text: "Uneven coating thickness and poor coverage." },
    //     { value: "B", text: "Faster curing time." },
    //     { value: "C", text: "Improved adhesion." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 49,
    //   question:
    //     "How can excessive powder buildup on hooks and hangers be prevented?",
    //   options: [
    //     { value: "A", text: "Regular cleaning and maintenance." },
    //     { value: "B", text: "Increasing spray gun voltage." },
    //     { value: "C", text: "Reducing oven temperature." },
    //   ],
    //   correct: "A",
    // },
    // {
    //   id: 50,
    //   question: "What happens if powder coating is applied too thickly?",
    //   options: [
    //     {
    //       value: "A",
    //       text: "It can lead to poor adhesion, sagging, and uneven curing.",
    //     },
    //     { value: "B", text: "It improves surface smoothness." },
    //     { value: "C", text: "It reduces energy consumption during curing." },
    //   ],
    //   correct: "A",
    // },
  ];

  const getCertificate = async (finalGrade, customName = null) => {
    if (!user) return;

    setCertificateLoading(true);
    try {
      const res = await axios.post(
        `${base_url}user/certificates/get_certificate.php`,
        {
          user_id: user.user_id,
          grade: finalGrade,
          email: user.user_email,
          name: customName || user.user_name,
        }
      );

      if (res.data.status === "success") {
        setHasCertificate(true);
        window.localStorage.setItem(`has_certificate_${user.user_id}`, "true");
        setShowNameModal(false);

        Swal.fire({
          title: "Congratulations! 🎉",
          text: res.data.message,
          icon: "success",
          confirmButtonText: "Excellent!",
          confirmButtonColor: "#dc2626",
        });
      } else {
        Swal.fire({
          title: "Quiz Submitted",
          text: res.data.message,
          icon: "success",
          confirmButtonColor: "#dc2626",
        });
        setShowNameModal(false);
      }
    } catch (error) {
      Swal.fire({
        title: "Quiz Submitted",
        text: error.response?.data?.message || "An error occurred",
        icon: "success",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setCertificateLoading(false);
    }
  };

  const shuffle = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const questions = useMemo(() => {
    const shuffled = originalQuestions.map((q) => ({
      ...q,
      options: shuffle(q.options),
    }));
    return shuffle(shuffled);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleQuizChange = (questionId, answer) => {
    // Only allow setting the answer once per question
    if (!answers[questionId]) {
      setAnswers({ ...answers, [questionId]: answer });

      // Find the current question object
      const currentQ = questions.find((q) => q.id === questionId);

      // Set feedback for this question
      setShowFeedback({
        ...showFeedback,
        [questionId]: {
          selected: answer,
          correct: currentQ.correct,
        },
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / questions.length) * 100);
    setScore(finalScore);
    setGrade(correctCount);
    setLastScore(finalScore);

    // Update attempts and save to localStorage if user exists
    const newAttempts = quizAttempts + 1;
    setQuizAttempts(newAttempts);

    if (user && typeof window !== "undefined") {
      window.localStorage.setItem(
        `quiz_score_${user.user_id}`,
        finalScore.toString()
      );
      window.localStorage.setItem(
        `quiz_attempts_${user.user_id}`,
        newAttempts.toString()
      );
    }

    setQuizSubmitted(true);

    // If score >= 80%, show name input modal for certificate
    if (finalScore >= 80) {
      setShowNameModal(true);
      setCertificateName(user?.user_name || ""); // Pre-fill with user's name
    } else if (user) {
      // Send the failed attempt if user is available
      axios
        .post(`${base_url}user/certificates/record_attempt.php`, {
          user_id: user.user_id,
          grade: finalScore,
          email: user.user_email,
          name: user.user_name,
          status: "failed",
        })
        .catch((error) => {
          console.error("Error recording attempt:", error);
        });

      Swal.fire({
        title: "Quiz Completed",
        html: `
          <div style="text-align: center;">
            <p><strong>Your Score: ${finalScore}%</strong></p>
            <p style="color: #dc2626;">You need at least 80% to pass and receive your certificate.</p>
            <p style="margin-top: 1rem;">Don't worry! Review the training materials and try again.</p>
            <p><strong>Attempt: ${newAttempts}</strong></p>
          </div>
        `,
        icon: "info",
        confirmButtonText: "Try Again",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const handleCertificateNameSubmit = () => {
    if (certificateName.trim() === "") {
      Swal.fire({
        title: "Name Required",
        text: "Please enter your full name for the certificate",
        icon: "warning",
        confirmButtonColor: "#dc2626",
      });
      return;
    }

    getCertificate(score, certificateName.trim());
  };

  const resetQuiz = () => {
    setQuizSubmitted(false);
    setAnswers({});
    setScore(null);
    setCurrentQuestion(0);
    setShowFeedback({});
  };

  const filteredFAQs = faqData.filter(
    (faq) =>
      faq.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.cause.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.solution.some((sol) =>
        sol.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  // Handle PDF downloads
  const handleDownload = (e, pdfPath) => {
    e.preventDefault();

    // Check if we're in the browser
    if (typeof window === "undefined") return;

    // Check if user is authenticated before allowing download
    if (
      !window.localStorage.getItem("token") ||
      !window.localStorage.getItem("user")
    ) {
      Swal.fire({
        title: "Authentication Required",
        text: "Please log in to download resources",
        icon: "info",
        confirmButtonText: "Login",
      }).then(() => {
        router.push("/login");
      });
      return;
    }

    // Create a link element and trigger the download
    const link = document.createElement("a");
    link.href = pdfPath;
    link.download = pdfPath.split("/").pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-pink-50 to-red-100">
        <div className="flex flex-col items-center gap-6">
          <svg
            className="animate-spin h-16 w-16 text-red-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <div className="text-xl font-semibold text-red-500">
            Loading Certification Page...
          </div>
          <div className="text-gray-500">
            Please wait while we verify your account.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-red-100 min-h-screen">
      {/* Certificate Name Modal */}
      {showNameModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <h3 className="text-2xl font-bold text-red-900 mb-4">
              Enter Your Full Name for Certificate
            </h3>
            <p className="text-gray-600 mb-6">
              Congratulations on passing the certification! Please enter your
              full name exactly as you want it to appear on your certificate.
            </p>
            <div className="mb-4">
              <label
                htmlFor="certificate-name"
                className="block text-sm font-medium text-red-900 mb-1"
              >
                Full Name
              </label>
              <input
                placeholder={"example: John Doe Wilson "}
                type="text"
                id="certificate-name"
                onChange={(e) => setCertificateName(e.target.value)}
                className="w-full p-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowNameModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleCertificateNameSubmit}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                disabled={certificateLoading}
              >
                {certificateLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader className="w-4 h-4 animate-spin" />
                    Processing...
                  </div>
                ) : (
                  "Get Certificate"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <PagesBanner
        fillColor="#f8f5f6"
        textOptions={bannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/certification-banner.jpg"
        className="bg-gradient-to-b from-red-900 to-red-800 text-white py-16"
      />

      <div className="container mx-auto px-4 py-12">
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
          <p className="mt-4 text-gray-600 text-center">
            Please watch the training video above before taking the
            certification quiz below to ensure you are well-prepared.
          </p>
        </Section>

        <Section
          icon={<CheckCircle className="w-6 h-6 text-red-900" />}
          title={`Certification Quiz `}
        >
          {certificateLoading ? (
            <div className="text-center py-8">
              <Loader className="w-8 h-8 animate-spin text-red-600 mx-auto mb-4" />
              <p className="text-gray-600">Generating your certificate...</p>
            </div>
          ) : quizSubmitted ? (
            <div className="text-center">
              <div className="mb-6">
                {score >= 80 ? (
                  <div className="text-center">
                    <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-green-600 mb-2">
                      Congratulations! 🎉
                    </h3>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-4">
                      <p className="text-2xl font-bold text-green-800 mb-2">
                        Score: {score}%
                      </p>
                      <p className="text-green-700 mb-3">
                        You've successfully passed the certification quiz!
                      </p>
                      {hasCertificate && (
                        <div className="flex items-center justify-center gap-2 text-green-600">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-medium">
                            Certificate sent to your email
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-red-600 mb-2">
                      Keep Learning!
                    </h3>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
                      <p className="text-2xl font-bold text-red-800 mb-2">
                        Score: {score}%
                      </p>
                      <p className="text-red-700 mb-3">
                        You need at least 80% to pass and receive your
                        certificate.
                      </p>
                      <p className="text-gray-600">
                        Review the training materials and try again!
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* <div className="flex gap-4 justify-center">
                <button
                  onClick={resetQuiz}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </button>
                {score >= 40 && (
                  <button
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
                  >
                    <Award className="w-4 h-4" />
                    View Certificate Status
                  </button>
                )}
              </div> */}

              {/* <div className="mt-6 text-sm text-gray-500">
                <p>Attempt #{quizAttempts}</p>
                {lastScore && <p>Best Score: {lastScore}%</p>}
              </div> */}
            </div>
          ) : (
            <form onSubmit={handleQuizSubmit} className="w-[100%] mx-auto">
              <div className="mb-6">
                <Progress
                  percent={Math.round(
                    (Object.keys(answers).length / questions.length) * 100
                  )}
                  showInfo={false}
                  strokeColor="#dc2626"
                />
                <p className="text-gray-600 mt-2 text-center">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
                {/* {quizAttempts > 0 && (
                  <p className="text-sm text-gray-500 text-center mt-1">
                    Previous attempts: {quizAttempts} | Best score:{" "}
                    {lastScore || 0}%
                  </p>
                )} */}
              </div>

              <div className="mb-8 p-4 bg-red-50 rounded-lg">
                <h3 className="text-lg font-semibold text-red-900 mb-4">
                  {questions[currentQuestion].question}
                </h3>
                {questions[currentQuestion].options.map((option, index) => {
                  const letter = String.fromCharCode(65 + index);
                  const currentQuestionId = questions[currentQuestion].id;
                  const isSelected =
                    answers[currentQuestionId] === option.value;
                  const isCorrect =
                    option.value === questions[currentQuestion].correct;
                  const isIncorrect = isSelected && !isCorrect;
                  const isSelectedCorrect = isSelected && isCorrect;
                  const isCorrectAnswer =
                    option.value === questions[currentQuestion].correct;
                  const questionAnswered = !!answers[currentQuestionId];

                  return (
                    <label
                      key={option.value}
                      className={`mb-2 flex p-1.5 items-center ${
                        questionAnswered ? "cursor-default" : "cursor-pointer"
                      } ${
                        isSelectedCorrect
                          ? "bg-green-100  rounded"
                          : isIncorrect
                            ? "bg-red-100  rounded"
                            : questionAnswered && isCorrectAnswer
                              ? "bg-green-100 rounded"
                              : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${questions[currentQuestion].id}`}
                        value={option.value}
                        checked={
                          answers[questions[currentQuestion].id] ===
                          option.value
                        }
                        onChange={() =>
                          handleQuizChange(
                            questions[currentQuestion].id,
                            option.value
                          )
                        }
                        className="mr-2 text-red-600 focus:ring-red-500"
                        disabled={questionAnswered}
                        required={!questionAnswered}
                      />
                      <span className="text-gray-600 flex-grow">
                        {letter}. {option.text}
                      </span>
                      {isSelectedCorrect && (
                        <Check className="w-5 h-5 text-green-600 ml-2" />
                      )}
                      {isIncorrect && (
                        <X className="w-5 h-5 text-red-600 ml-2" />
                      )}
                      {questionAnswered && isCorrectAnswer && !isSelected && (
                        <Check className="w-5 h-5 text-green-600 ml-2" />
                      )}
                    </label>
                  );
                })}
              </div>

              <div className="flex justify-between items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentQuestion((prev) => Math.max(prev - 1, 0))
                  }
                  disabled={currentQuestion === 0}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors disabled:opacity-50"
                >
                  Previous
                </button>

                {currentQuestion < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentQuestion((prev) =>
                        Math.min(prev + 1, questions.length - 1)
                      )
                    }
                    className="px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                    disabled={!answers[questions[currentQuestion].id]}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors"
                    disabled={Object.keys(answers).length !== questions.length}
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </form>
          )}
        </Section>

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
                <div className="absolute inset-x-0 bottom-0 text-white p-6 transition-all duration-500 ease-out">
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
              className=" border-[2px] border-red-600 flex items-center gap-2 mx-auto mt-4 hover:bg-red-700 hover:text-white text-red-600  px-8 py-4 w-fit rounded-full text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <DownloadIcon />
              <span>Download</span>
            </button>
          </div>
        </Section>

        <Section
          icon={<Headphones className="w-6 h-6 text-red-900" />}
          title="Contact Us"
        >
          {submitted ? (
            <div className="flex items-center gap-3 text-green-600">
              <CheckCircle className="w-6 h-6" />
              <p>Thank you for your submission! We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-red-900"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-red-900"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full p-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-red-900"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="mt-1 w-full p-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
              >
                Submit
              </button>
            </form>
          )}
        </Section>
      </div>
    </div>
  );
};

export default CertificationPage;
