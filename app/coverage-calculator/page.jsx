"use client";

import React, { useState, useEffect } from "react";
import {
  Calculator,
  RotateCcw,
  Info,
  Zap,
  DollarSign,
  Ruler,
  Weight,
  Target,
} from "lucide-react";

export default function PowderCoatingCalculator() {
  const [isVisible, setIsVisible] = useState(false);
  const [unit, setUnit] = useState("KG"); // KG or LB
  const [advancedMode, setAdvancedMode] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState("");

  const [inputs, setInputs] = useState({
    length: "",
    width: "",
    specificGravity: "",
    transferEfficiency: "",
    milThickness: "",
    costPerKG: "",
    sqM: "",
  });

  const [results, setResults] = useState({
    sqM: 0,
    kgNeeded: 0,
    costPerSqM: 0,
    totalCost: 0,
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const calculate = () => {
    const length = parseFloat(inputs.length) || 0;
    const width = parseFloat(inputs.width) || 0;
    const specificGravity = parseFloat(inputs.specificGravity) || 1.5;
    const transferEfficiency = parseFloat(inputs.transferEfficiency) || 75;
    const milThickness = parseFloat(inputs.milThickness) || 2;
    const costPerKG = parseFloat(inputs.costPerKG) || 0;

    // Calculate square meters
    const sqM = (length * width) / 10000; // Convert from cm² to m²

    // Calculate powder needed (basic formula for demonstration)
    const theoreticalCoverage =
      (1000000 * transferEfficiency) /
      100 /
      (milThickness * 25.4 * specificGravity);
    const kgNeeded = sqM / theoreticalCoverage;

    // Calculate costs
    const costPerSqM = costPerKG > 0 ? (kgNeeded * costPerKG) / sqM : 0;
    const totalCost = sqM * costPerSqM;

    setResults({
      sqM: sqM.toFixed(2),
      kgNeeded: kgNeeded.toFixed(3),
      costPerSqM: costPerSqM.toFixed(2),
      totalCost: totalCost.toFixed(2),
    });
  };

  const resetCalculator = () => {
    setInputs({
      length: "",
      width: "",
      specificGravity: "",
      transferEfficiency: "",
      milThickness: "",
      costPerKG: "",
      sqM: "",
    });
    setResults({
      sqM: 0,
      kgNeeded: 0,
      costPerSqM: 0,
      totalCost: 0,
    });
  };

  const tooltips = {
    specificGravity:
      "This number can be located on each powders' application guide (PDF) under the 'Powder Characteristics' section. Or, you can browse our documents section for your powder.",
    transferEfficiency:
      "Percentage (1-100%) that your powder will adhere to your part.",
    milThickness:
      "Number used to determine how many 'mils' or how thick your coating will be.",
    costPerKG:
      "Financial cost of powder per 1 KG. Shown on each of our powder product pages.",
    sqM: "Square feet of your part. Sq M = Length x Width. This value cannot exceed the Sq M Coverage.",
    coverage:
      "Represents the estimated Sq M coverage 1 KG of powder would yield.",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-4 md:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{backgroundColor: '#00BEEE'}}></div> */}
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"
          style={{ backgroundColor: "#E92F3D" }}
        ></div>
      </div>

      <div
        className={`max-w-7xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 animate-bounce"
            style={{ backgroundColor: "#E92F3D" }}
          >
            <Calculator className="w-8 h-8 text-white" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#0A2347" }}
          >
            Powder Coating Calculator
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Calculate precise powder coating requirements for your projects
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Instructions Panel */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 sticky top-8">
              <h2
                className="text-2xl font-bold mb-6 flex items-center"
                style={{ color: "#0A2347" }}
              >
                <Info className="w-6 h-6 mr-3" style={{ color: "#E92F3D" }} />
                How to use this tool
              </h2>

              <div className="space-y-6 text-slate-600">
                <div
                  className="p-4 rounded-2xl"
                  style={{ backgroundColor: "" }}
                >
                  <p className="font-semibold !text-black mb-2">
                    This calculator generates estimates based on{" "}
                    <span style={{ color: "#E92F3D" }}>1 KG of powder</span>.
                  </p>
                </div>

                <p>
                  Enter your values under the "Input" area and click calculate
                  to get started.
                </p>

                <div className="space-y-4">
                  {Object.entries(tooltips).map(([key, tooltip], index) => (
                    <div
                      key={key}
                      className={`transform transition-all duration-500 delay-${
                        index * 100
                      }`}
                    >
                      <div
                        className="p-4 rounded-xl border-l-4 cursor-pointer hover:shadow-lg transition-all duration-300"
                        style={{
                          borderLeftColor:
                            key === "specificGravity"
                              ? "#E92F3D"
                              : key === "transferEfficiency"
                              ? "#00BEEE"
                              : "#0A2347",
                        }}
                        onClick={() =>
                          setActiveTooltip(activeTooltip === key ? "" : key)
                        }
                      >
                        <h4
                          className="font-semibold capitalize mb-2"
                          style={{ color: "#0A2347" }}
                        >
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                          :
                        </h4>
                        <p
                          className={`text-sm transition-all duration-300 ${
                            activeTooltip === key
                              ? "opacity-100 max-h-32"
                              : "opacity-70 max-h-16 overflow-hidden"
                          }`}
                        >
                          {tooltip}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Panel */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8">
              {/* Unit Toggle */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold" style={{ color: "#0A2347" }}>
                  Input
                </h2>
                <div className="flex items-center space-x-3">
                  <span
                    className={`font-semibold ${
                      unit === "KG" ? "opacity-100" : "opacity-50"
                    }`}
                    style={{ color: "#0A2347" }}
                  >
                    KG
                  </span>
                  <button
                    onClick={() => setUnit(unit === "KG" ? "LB" : "KG")}
                    className="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none"
                    style={{
                      backgroundColor: unit === "KG" ? "#00BEEE" : "#E92F3D",
                    }}
                  >
                    <div
                      className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                        unit === "KG" ? "translate-x-1" : "translate-x-8"
                      }`}
                    ></div>
                  </button>
                  <span
                    className={`font-semibold ${
                      unit === "LB" ? "opacity-100" : "opacity-50"
                    }`}
                    style={{ color: "#0A2347" }}
                  >
                    LB
                  </span>
                </div>
              </div>

              {/* Advanced Calculator Toggle */}
              <div className="mb-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={advancedMode}
                    onChange={(e) => setAdvancedMode(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                      advancedMode ? "border-transparent" : "border-slate-300"
                    }`}
                    style={{
                      backgroundColor: advancedMode ? "#00BEEE" : "transparent",
                    }}
                  >
                    {advancedMode && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="font-semibold text-slate-700">
                    Advanced Calculator
                  </span>
                </label>
              </div>

              <div className="space-y-6">
                {/* Length */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3">
                    <Ruler
                      className="w-5 h-5 mr-2"
                      style={{ color: "#E92F3D" }}
                    />
                    Length in M (#)
                  </label>
                  <input
                    type="number"
                    value={inputs.length}
                    onChange={(e) =>
                      handleInputChange("length", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                    placeholder="Enter length"
                  />
                </div>

                {/* Width */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3">
                    <Ruler
                      className="w-5 h-5 mr-2"
                      style={{ color: "#00BEEE" }}
                    />
                    Width in M (#)
                  </label>
                  <input
                    type="number"
                    value={inputs.width}
                    onChange={(e) => handleInputChange("width", e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                    placeholder="Enter width"
                  />
                </div>

                {/* Advanced Fields */}
                {advancedMode && (
                  <>
                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <Weight
                          className="w-5 h-5 mr-2"
                          style={{ color: "#0A2347" }}
                        />
                        Specific Gravity
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={inputs.specificGravity}
                        onChange={(e) =>
                          handleInputChange("specificGravity", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder="e.g., 1.5"
                      />
                    </div>

                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <Zap
                          className="w-5 h-5 mr-2"
                          style={{ color: "#E92F3D" }}
                        />
                        Transfer Efficiency (%)
                      </label>
                      <input
                        type="number"
                        value={inputs.transferEfficiency}
                        onChange={(e) =>
                          handleInputChange(
                            "transferEfficiency",
                            e.target.value
                          )
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder="e.g., 75"
                      />
                    </div>

                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <Target
                          className="w-5 h-5 mr-2"
                          style={{ color: "#00BEEE" }}
                        />
                        Mil Thickness
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={inputs.milThickness}
                        onChange={(e) =>
                          handleInputChange("milThickness", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder="e.g., 2.0"
                      />
                    </div>

                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <DollarSign
                          className="w-5 h-5 mr-2"
                          style={{ color: "#0A2347" }}
                        />
                        Cost per KG (optional)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={inputs.costPerKG}
                        onChange={(e) =>
                          handleInputChange("costPerKG", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder="e.g., 15.50"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Buttons */}
              <div className="mt-8 space-y-4">
                <button
                  onClick={calculate}
                  className="w-full py-4 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  style={{ backgroundColor: "#E92F3D" }}
                >
                  <Calculator className="w-6 h-6 mr-3" />
                  CALCULATE
                </button>

                <button
                  onClick={resetCalculator}
                  className="w-full py-4 bg-slate-200 text-slate-700 font-bold text-lg rounded-2xl hover:bg-slate-300 transition-all duration-300 flex items-center justify-center"
                >
                  <RotateCcw className="w-6 h-6 mr-3" />
                  RESET
                </button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 p-8 sticky top-8">
              <h2
                className="text-2xl font-bold mb-8 flex items-center"
                style={{ color: "#0A2347" }}
              >
                <Target className="w-6 h-6 mr-3" style={{ color: "#00BEEE" }} />
                Results
              </h2>

              <div className="space-y-6">
                <div
                  className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                  style={{
                    borderColor: "#00BEEE",
                    backgroundColor: "rgba(0, 190, 238, 0.05)",
                  }}
                >
                  <div className="text-sm font-semibold text-slate-600 mb-2">
                    Sq M:
                  </div>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "#0A2347" }}
                  >
                    {results.sqM}
                  </div>
                </div>

                <div
                  className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                  style={{
                    borderColor: "#E92F3D",
                    backgroundColor: "rgba(233, 47, 61, 0.05)",
                  }}
                >
                  <div className="text-sm font-semibold text-slate-600 mb-2">
                    KG Needed (rounded):
                  </div>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "#0A2347" }}
                  >
                    {results.kgNeeded}
                  </div>
                </div>

                {advancedMode && inputs.costPerKG && (
                  <>
                    <div
                      className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                      style={{
                        borderColor: "#0A2347",
                        backgroundColor: "rgba(10, 35, 71, 0.05)",
                      }}
                    >
                      <div className="text-sm font-semibold text-slate-600 mb-2">
                        Cost / Sq M:
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#0A2347" }}
                      >
                        ${results.costPerSqM}
                      </div>
                    </div>

                    <div
                      className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                      style={{
                        borderColor: "#00BEEE",
                        backgroundColor: "rgba(0, 190, 238, 0.05)",
                      }}
                    >
                      <div className="text-sm font-semibold text-slate-600 mb-2">
                        Total Cost:
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#0A2347" }}
                      >
                        ${results.totalCost}
                      </div>
                    </div>
                  </>
                )}

                <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-slate-100 to-blue-50">
                  <p className="text-sm text-slate-600 text-center">
                    <strong>Note:</strong> These are estimates for planning
                    purposes. Actual requirements may vary based on application
                    conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
