"use client";
import React, { lazy, Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import { Spin } from "antd";
import useCartHook from "@/hooks/useCart";
import Banels from "@/components/getQuote/Banels/Banels";
import Summary from "@/components/getQuote/Summary/Summary";

export default function App() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [activeStep, setActiveStep] = useState(0);
  const [numberOfBanels, setNumberOfBanels] = useState(0);
  const { setCart, cart } = useCartHook();

  // تحديث الـ state بناءً على الـ URL
  useEffect(() => {
    const stepFromUrl = searchParams.get("step");

    if (stepFromUrl === "2") {
      setActiveStep(1);
    } else {
      // لو مفيش step أو step=1 يروح للـ Banels
      setActiveStep(0);
    }
  }, [searchParams]);

  // تحديث الـ URL لما الـ step يتغير
  const handleStepChange = (stepId) => {
    setActiveStep(stepId);
    router.push(`/get-quote?step=${stepId + 1}`, { scroll: false });
  };

  const steps = [
    { id: 0, title: "Get a quote" },
    { id: 1, title: `Cart (${cart?.length > 0 ? cart?.length : "0"})` },
  ];

  return (
    <>
      <div className="p-3 md:p-6">
        <ol className="flex items-center w-full p-3 space-x-2 text-xs md:text-sm font-medium text-center text-white bg-[rgba(9,33,67,1)] border border-gray-700 rounded-lg shadow-sm sm:text-base sm:p-4 sm:space-x-4 rtl:space-x-reverse">
          {steps.map((step, index) => (
            <li
              onClick={() => handleStepChange(step?.id)}
              key={index}
              className={`flex items-center cursor-pointer ${
                index === activeStep
                  ? "text-white dark:text-white"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <span
                className={`flex items-center justify-center w-4 h-4 md:w-6 md:h-6 me-2 text-xs border rounded-full font-bold transition ${
                  index === activeStep
                    ? "bg-white shadow-md text-gray-500 border-white"
                    : "border-gray-500 text-gray-300"
                }`}
              >
                {index + 1}
              </span>

              {step.title}
              {index < steps.length - 1 && (
                <svg
                  style={{ width: "14px", height: "14px" }}
                  className="!w-[14px] !h-[14px] ms-2 sm:ms-4 rtl:rotate-180"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 12 10"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m7 9 4-4-4-4M1 9l4-4-4-4"
                  />
                </svg>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Suspense
            fallback={
              <div className="flex h-60 justify-center items-center">
                <Spin size="large" />
              </div>
            }
          >
            {activeStep === 0 && (
              <Banels
                activeStep={activeStep}
                setActiveStep={handleStepChange}
              />
            )}
            {activeStep === 1 && (
              <Summary
                activeStep={activeStep}
                setActiveStep={handleStepChange}
              />
            )}
          </Suspense>
        </div>
      </div>
    </>
  );
}
