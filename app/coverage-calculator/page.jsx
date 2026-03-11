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
  Square,
} from "lucide-react";

export default function PowderCoatingCalculator() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLbMode, setIsLbMode] = useState(false); // false = KG, true = LB
  const [advancedMode, setAdvancedMode] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState("");

  const [inputs, setInputs] = useState({
    length: "",
    width: "",
    specificGravity: "",
    transferEfficiency: "",
    milThickness: "",
    costPerUnit: "",
    customArea: "",
  });

  const [results, setResults] = useState({
    area: "0.00",
    powderNeeded: "0.00",
    coverage: "",
    costPerArea: "",
    totalCost: "",
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const calculate = () => {
    const l = parseFloat(inputs.length) || 0;
    const w = parseFloat(inputs.width) || 0;
    const customArea = parseFloat(inputs.customArea) || 0;

    // Default industry values if left blank
    const sg = parseFloat(inputs.specificGravity) || 1.5;
    const te = parseFloat(inputs.transferEfficiency) || 60;
    const mils = parseFloat(inputs.milThickness) || 2;
    const cost = parseFloat(inputs.costPerUnit) || 0;

    // 1. Calculate Area
    let calculatedArea = 0;
    if (customArea > 0) {
      calculatedArea = customArea;
    } else {
      if (isLbMode) {
        // Length and Width are in Inches. 1 Sq Ft = 144 Sq Inches
        calculatedArea = (l * w) / 144;
      } else {
        // Length and Width are in Meters
        calculatedArea = l * w;
      }
    }

    // 2. Calculate Coverage based on the strict formula
    let coverage_lb_sqft = (192.3 / sg / mils) * (te / 100);
    let finalCoverage = 0;

    if (isLbMode) {
      finalCoverage = coverage_lb_sqft; // Sq Ft per LB
    } else {
      // Convert Sq Ft per LB to Sq M per KG
      finalCoverage = coverage_lb_sqft * 0.204816;
    }

    // 3. Calculate Needed Amount
    const powderNeeded =
      calculatedArea > 0 && finalCoverage > 0
        ? calculatedArea / finalCoverage
        : 0;

    // 4. Calculate Costs
    const costPerArea =
      cost > 0 && finalCoverage > 0 ? cost / finalCoverage : 0;
    const totalCost = calculatedArea * costPerArea;

    setResults({
      area: calculatedArea > 0 ? calculatedArea.toFixed(2) : "0.00",
      powderNeeded: powderNeeded > 0 ? powderNeeded.toFixed(2) : "0.00",
      coverage: finalCoverage > 0 ? finalCoverage.toFixed(2) : "",
      costPerArea: costPerArea > 0 ? costPerArea.toFixed(2) : "",
      totalCost: totalCost > 0 ? totalCost.toFixed(2) : "",
    });
  };

  const resetCalculator = () => {
    setInputs({
      length: "",
      width: "",
      specificGravity: "",
      transferEfficiency: "",
      milThickness: "",
      costPerUnit: "",
      customArea: "",
    });
    setResults({
      area: "0.00",
      powderNeeded: "0.00",
      coverage: "",
      costPerArea: "",
      totalCost: "",
    });
  };

  // Dynamic texts based on mode
  const unitLabel = isLbMode ? "LB" : "KG";
  const lengthUnitLabel = isLbMode ? "Inches" : "M";
  const areaUnitLabel = isLbMode ? "Sq Ft" : "Sq M";

  const tooltips = {
    specificGravity:
      "This number can be located on each powders' application guide (PDF) under the 'Powder Characteristics' section.",
    transferEfficiency:
      "Percentage (1-100%) that your powder will adhere to your part.",
    milThickness:
      "Number used to determine how many 'mils' or how thick your coating will be.",
    costPerUnit: `Financial cost of powder per 1 ${unitLabel}.`,
    customArea: `Square ${isLbMode ? "feet" : "meters"} of your part. ${areaUnitLabel} = Length x Width.`,
    coverage: `Represents the estimated ${areaUnitLabel} coverage 1 ${unitLabel} of powder would yield.`,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-4 md:p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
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
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold !text-black mb-2">
                    This calculator generates estimates based on{" "}
                    <span style={{ color: "#E92F3D" }}>
                      1 {unitLabel} of powder
                    </span>
                    .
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
                        className="p-4 rounded-xl border-l-4 cursor-pointer hover:shadow-lg transition-all duration-300 bg-white"
                        style={{
                          borderLeftColor:
                            key === "specificGravity" || key === "costPerUnit"
                              ? "#E92F3D"
                              : key === "transferEfficiency" ||
                                  key === "customArea"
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
                          {key === "costPerUnit"
                            ? `Cost per ${unitLabel}`
                            : key === "customArea"
                              ? `Your ${areaUnitLabel}`
                              : key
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
                      !isLbMode ? "opacity-100" : "opacity-50"
                    }`}
                    style={{ color: "#0A2347" }}
                  >
                    KG
                  </span>
                  <button
                    onClick={() => {
                      setIsLbMode(!isLbMode);
                      resetCalculator();
                    }}
                    className="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none"
                    style={{
                      backgroundColor: !isLbMode ? "#00BEEE" : "#E92F3D",
                    }}
                  >
                    <div
                      className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                        !isLbMode ? "translate-x-1" : "translate-x-8"
                      }`}
                    ></div>
                  </button>
                  <span
                    className={`font-semibold ${
                      isLbMode ? "opacity-100" : "opacity-50"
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
                    Length in {lengthUnitLabel} (#)
                  </label>
                  <input
                    type="number"
                    value={inputs.length}
                    onChange={(e) =>
                      handleInputChange("length", e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                    placeholder={`Enter length`}
                  />
                </div>

                {/* Width */}
                <div className="group">
                  <label className="flex items-center text-slate-700 font-semibold mb-3">
                    <Ruler
                      className="w-5 h-5 mr-2"
                      style={{ color: "#00BEEE" }}
                    />
                    Width in {lengthUnitLabel} (#)
                  </label>
                  <input
                    type="number"
                    value={inputs.width}
                    onChange={(e) => handleInputChange("width", e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                    placeholder={`Enter width`}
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
                        placeholder="Default: 1.5"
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
                        placeholder="Default: 60"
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
                        placeholder="Default: 2.0"
                      />
                    </div>

                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <DollarSign
                          className="w-5 h-5 mr-2"
                          style={{ color: "#0A2347" }}
                        />
                        Cost per {unitLabel} (optional)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={inputs.costPerUnit}
                        onChange={(e) =>
                          handleInputChange("costPerUnit", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder="e.g., 15.50"
                      />
                    </div>

                    <div className="group">
                      <label className="flex items-center text-slate-700 font-semibold mb-3">
                        <Square
                          className="w-5 h-5 mr-2"
                          style={{ color: "#E92F3D" }}
                        />
                        Your {areaUnitLabel} (optional)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={inputs.customArea}
                        onChange={(e) =>
                          handleInputChange("customArea", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 hover:border-slate-300"
                        placeholder={`Directly enter ${areaUnitLabel}`}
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
                {/* 1. Area Box */}
                <div
                  className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                  style={{
                    borderColor: "#00BEEE",
                    backgroundColor: "rgba(0, 190, 238, 0.05)",
                  }}
                >
                  <div className="text-sm font-semibold text-slate-600 mb-2">
                    {areaUnitLabel}:
                  </div>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "#0A2347" }}
                  >
                    {results.area}
                  </div>
                </div>

                {/* 2. Powder Needed Box */}
                <div
                  className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                  style={{
                    borderColor: "#E92F3D",
                    backgroundColor: "rgba(233, 47, 61, 0.05)",
                  }}
                >
                  <div className="text-sm font-semibold text-slate-600 mb-2">
                    {unitLabel} Needed (rounded):
                  </div>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "#0A2347" }}
                  >
                    {results.powderNeeded}
                  </div>
                </div>

                {/* 3. Advanced Results */}
                {advancedMode && (
                  <>
                    <div
                      className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                      style={{
                        borderColor: "#0A2347",
                        backgroundColor: "rgba(10, 35, 71, 0.05)",
                      }}
                    >
                      <div className="text-sm font-semibold text-slate-600 mb-2">
                        Estimated Coverage ({areaUnitLabel} / {unitLabel}):
                      </div>
                      <div
                        className="text-2xl font-bold"
                        style={{ color: "#0A2347" }}
                      >
                        {results.coverage || "0.00"}
                      </div>
                    </div>

                    {inputs.costPerUnit > 0 && (
                      <>
                        <div
                          className="p-6 rounded-2xl border-2 border-dashed transition-all duration-300 hover:shadow-lg"
                          style={{
                            borderColor: "#00BEEE",
                            backgroundColor: "rgba(0, 190, 238, 0.05)",
                          }}
                        >
                          <div className="text-sm font-semibold text-slate-600 mb-2">
                            Estimated Cost / {areaUnitLabel}:
                          </div>
                          <div
                            className="text-2xl font-bold"
                            style={{ color: "#0A2347" }}
                          >
                            ${results.costPerArea}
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
                            Estimated Total Cost:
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
                  </>
                )}

                <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-slate-100 to-blue-50 border border-slate-200">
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
