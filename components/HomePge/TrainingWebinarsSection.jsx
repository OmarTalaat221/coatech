"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function TrainingWebinarsSection() {
  const router = useRouter();
  return (
    <div
      className="relative min-h-screen bg-gray-900 overflow-hidden"
      // className="relative min-h-[calc(100vh-100px)] overflow-hidden"
      style={{
        backgroundImage: "url('/images/training.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        backgroundBlendMode: "overlay",
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="white"
          fillOpacity="1"
          d="M0,288L6.2,250.7C12.3,213,25,139,37,106.7C49.2,75,62,85,74,128C86.2,171,98,245,111,256C123.1,267,135,213,148,197.3C160,181,172,203,185,213.3C196.9,224,209,224,222,224C233.8,224,246,224,258,202.7C270.8,181,283,139,295,149.3C307.7,160,320,224,332,250.7C344.6,277,357,267,369,272C381.5,277,394,299,406,266.7C418.5,235,431,149,443,133.3C455.4,117,468,171,480,197.3C492.3,224,505,224,517,240C529.2,256,542,288,554,288C566.2,288,578,256,591,218.7C603.1,181,615,139,628,117.3C640,96,652,96,665,90.7C676.9,85,689,75,702,96C713.8,117,726,171,738,181.3C750.8,192,763,160,775,133.3C787.7,107,800,85,812,64C824.6,43,837,21,849,32C861.5,43,874,85,886,101.3C898.5,117,911,107,923,101.3C935.4,96,948,96,960,90.7C972.3,85,985,75,997,101.3C1009.2,128,1022,192,1034,202.7C1046.2,213,1058,171,1071,133.3C1083.1,96,1095,64,1108,64C1120,64,1132,96,1145,106.7C1156.9,117,1169,107,1182,138.7C1193.8,171,1206,245,1218,250.7C1230.8,256,1243,192,1255,176C1267.7,160,1280,192,1292,202.7C1304.6,213,1317,203,1329,186.7C1341.5,171,1354,149,1366,165.3C1378.5,181,1391,235,1403,261.3C1415.4,288,1428,288,1434,288L1440,288L1440,0L1433.8,0C1427.7,0,1415,0,1403,0C1390.8,0,1378,0,1366,0C1353.8,0,1342,0,1329,0C1316.9,0,1305,0,1292,0C1280,0,1268,0,1255,0C1243.1,0,1231,0,1218,0C1206.2,0,1194,0,1182,0C1169.2,0,1157,0,1145,0C1132.3,0,1120,0,1108,0C1095.4,0,1083,0,1071,0C1058.5,0,1046,0,1034,0C1021.5,0,1009,0,997,0C984.6,0,972,0,960,0C947.7,0,935,0,923,0C910.8,0,898,0,886,0C873.8,0,862,0,849,0C836.9,0,825,0,812,0C800,0,788,0,775,0C763.1,0,751,0,738,0C726.2,0,714,0,702,0C689.2,0,677,0,665,0C652.3,0,640,0,628,0C615.4,0,603,0,591,0C578.5,0,566,0,554,0C541.5,0,529,0,517,0C504.6,0,492,0,480,0C467.7,0,455,0,443,0C430.8,0,418,0,406,0C393.8,0,382,0,369,0C356.9,0,345,0,332,0C320,0,308,0,295,0C283.1,0,271,0,258,0C246.2,0,234,0,222,0C209.2,0,197,0,185,0C172.3,0,160,0,148,0C135.4,0,123,0,111,0C98.5,0,86,0,74,0C61.5,0,49,0,37,0C24.6,0,12,0,6,0L0,0Z"
        ></path>
      </svg>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 ml-16">
        <div className="max-w-6xl mx-auto text-center">
          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-1 h-16 bg-red-600 mr-6"></div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
                TRAINING & WEBINARS
              </h1>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12 max-w-5xl mx-auto">
            <p className="text-white text-lg md:text-xl leading-relaxed font-light">
              Experience the epitome of professionalism and precision in the
              powder coating industry with COATECH Powder Coatings Academy
              (CPCA)'s comprehensive training workshops. Tailored for
              individuals and organizations aiming for the zenith of excellence,
              our workshops offer an unmatched platform to gain superior skills
              and insights from industry veterans, guaranteeing a competitive
              edge in the ever-evolving world of coatings. Instructed by the
              most distinguished professionals in the industry, CPCA's training
              programs are designed to equip you with the competitive advantage
              you seek. Elevate your proficiency with CPCA's professional Powder
              Coating Workshops. Embark on the journey to excellence with us!
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => router.push("/powder-coating")}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-300 min-w-48"
            >
              Powder Coating 101
            </button>
            <button
              onClick={() => router.push("/webinars")}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-300 min-w-48"
            >
              Webinars
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-red-600 opacity-30 rotate-45"></div>
      <div className="absolute bottom-20 left-40 w-24 h-24 border border-red-600 opacity-20 rotate-12"></div>

      {/* Simulated People Silhouettes */}
      <div className="absolute bottom-0 left-1/4 w-20 h-40 bg-gradient-to-t from-gray-800 to-transparent opacity-60 rounded-t-full"></div>
      <div className="absolute bottom-0 right-1/3 w-16 h-32 bg-gradient-to-t from-gray-700 to-transparent opacity-50 rounded-t-full"></div>
      <div className="absolute bottom-0 right-1/4 w-18 h-36 bg-gradient-to-t from-gray-800 to-transparent opacity-40 rounded-t-full"></div>

      <svg
        className="relative z-20"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="white"
          fillOpacity="1"
          d="M0,288L6.2,250.7C12.3,213,25,139,37,106.7C49.2,75,62,85,74,128C86.2,171,98,245,111,256C123.1,267,135,213,148,197.3C160,181,172,203,185,213.3C196.9,224,209,224,222,224C233.8,224,246,224,258,202.7C270.8,181,283,139,295,149.3C307.7,160,320,224,332,250.7C344.6,277,357,267,369,272C381.5,277,394,299,406,266.7C418.5,235,431,149,443,133.3C455.4,117,468,171,480,197.3C492.3,224,505,224,517,240C529.2,256,542,288,554,288C566.2,288,578,256,591,218.7C603.1,181,615,139,628,117.3C640,96,652,96,665,90.7C676.9,85,689,75,702,96C713.8,117,726,171,738,181.3C750.8,192,763,160,775,133.3C787.7,107,800,85,812,64C824.6,43,837,21,849,32C861.5,43,874,85,886,101.3C898.5,117,911,107,923,101.3C935.4,96,948,96,960,90.7C972.3,85,985,75,997,101.3C1009.2,128,1022,192,1034,202.7C1046.2,213,1058,171,1071,133.3C1083.1,96,1095,64,1108,64C1120,64,1132,96,1145,106.7C1156.9,117,1169,107,1182,138.7C1193.8,171,1206,245,1218,250.7C1230.8,256,1243,192,1255,176C1267.7,160,1280,192,1292,202.7C1304.6,213,1317,203,1329,186.7C1341.5,171,1354,149,1366,165.3C1378.5,181,1391,235,1403,261.3C1415.4,288,1428,288,1434,288L1440,288L1440,320L1433.8,320C1427.7,320,1415,320,1403,320C1390.8,320,1378,320,1366,320C1353.8,320,1342,320,1329,320C1316.9,320,1305,320,1292,320C1280,320,1268,320,1255,320C1243.1,320,1231,320,1218,320C1206.2,320,1194,320,1182,320C1169.2,320,1157,320,1145,320C1132.3,320,1120,320,1108,320C1095.4,320,1083,320,1071,320C1058.5,320,1046,320,1034,320C1021.5,320,1009,320,997,320C984.6,320,972,320,960,320C947.7,320,935,320,923,320C910.8,320,898,320,886,320C873.8,320,862,320,849,320C836.9,320,825,320,812,320C800,320,788,320,775,320C763.1,320,751,320,738,320C726.2,320,714,320,702,320C689.2,320,677,320,665,320C652.3,320,640,320,628,320C615.4,320,603,320,591,320C578.5,320,566,320,554,320C541.5,320,529,320,517,320C504.6,320,492,320,480,320C467.7,320,455,320,443,320C430.8,320,418,320,406,320C393.8,320,382,320,369,320C356.9,320,345,320,332,320C320,320,308,320,295,320C283.1,320,271,320,258,320C246.2,320,234,320,222,320C209.2,320,197,320,185,320C172.3,320,160,320,148,320C135.4,320,123,320,111,320C98.5,320,86,320,74,320C61.5,320,49,320,37,320C24.6,320,12,320,6,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
