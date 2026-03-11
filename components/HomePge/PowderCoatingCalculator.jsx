"use client";

import React, { useState } from "react";
import {
  Calculator,
  RotateCcw,
  HelpCircle,
  Settings,
  CheckCircle2,
  AlertCircle,
  Layers,
  Ruler,
  Package,
} from "lucide-react";

const InputField = ({
  label,
  value,
  onChange,
  error,
  placeholder,
  suffix,
  step = "any",
}) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-gray-700">{label}</label>
    <div className="relative">
      <input
        type="number"
        step={step}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 ${
          error
            ? "border-red-500 bg-red-50 focus:border-red-500"
            : "border-gray-200 bg-white focus:border-blue-500"
        } focus:outline-none focus:ring-4 focus:ring-blue-100`}
      />
      {suffix && (
        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
          {suffix}
        </span>
      )}
    </div>
    {error && (
      <div className="flex items-center gap-2 text-red-500 text-sm">
        <AlertCircle className="w-4 h-4" />
        {error}
      </div>
    )}
  </div>
);

const PowderCoatingCalculator = () => {
  const [unit, setUnit] = useState("kg"); // 'kg' or 'lb'
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [advancedMode, setAdvancedMode] = useState(false);

  // Default values matching the industry standard formula
  const [thickness, setThickness] = useState("2"); // Mils
  const [efficiency, setEfficiency] = useState("60"); // Percentage
  const [specificGravity, setSpecificGravity] = useState("1.5");

  const [results, setResults] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};

    if (!length || parseFloat(length) <= 0) {
      newErrors.length = "Length must be greater than 0";
    }
    if (!width || parseFloat(width) <= 0) {
      newErrors.width = "Width must be greater than 0";
    }
    if (advancedMode) {
      if (!thickness || parseFloat(thickness) <= 0) {
        newErrors.thickness = "Thickness must be greater than 0";
      }
      if (
        !efficiency ||
        parseFloat(efficiency) <= 0 ||
        parseFloat(efficiency) > 100
      ) {
        newErrors.efficiency = "Efficiency must be between 1-100%";
      }
      if (!specificGravity || parseFloat(specificGravity) <= 0) {
        newErrors.specificGravity = "Specific gravity must be greater than 0";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateCoverage = () => {
    if (!validateInputs()) return;

    const l = parseFloat(length);
    const w = parseFloat(width);
    const t = advancedMode ? parseFloat(thickness) : 2; // default 2 mils
    const eff = advancedMode ? parseFloat(efficiency) : 60; // default 60%
    const sg = advancedMode ? parseFloat(specificGravity) : 1.5; // default 1.5

    // 1. Calculate Area
    let calculatedArea = 0;
    if (unit === "lb") {
      // Length and Width are in Inches. 1 Sq Ft = 144 Sq Inches
      calculatedArea = (l * w) / 144;
    } else {
      // Length and Width are in Meters
      calculatedArea = l * w;
    }

    // 2. Calculate Coverage based on the strict formula
    // Powder Coverage = 192.3 / Specific Gravity / Mils x Transfer Efficiency
    let coverage_lb_sqft = (192.3 / sg / t) * (eff / 100);
    let finalCoverageRate = 0;

    if (unit === "lb") {
      finalCoverageRate = coverage_lb_sqft; // Sq Ft per LB
    } else {
      // Convert Sq Ft per LB to Sq M per KG
      finalCoverageRate = coverage_lb_sqft * 0.204816;
    }

    // 3. Calculate Needed Amount
    const powderNeeded =
      calculatedArea > 0 && finalCoverageRate > 0
        ? calculatedArea / finalCoverageRate
        : 0;

    setResults({
      area: calculatedArea.toFixed(2),
      powderNeeded: powderNeeded.toFixed(2),
      coverageRate: finalCoverageRate.toFixed(2),
      thickness: t,
      efficiency: eff,
      specificGravity: sg,
    });
  };

  const resetCalculator = () => {
    setLength("");
    setWidth("");
    setThickness("2");
    setEfficiency("60");
    setSpecificGravity("1.5");
    setResults(null);
    setErrors({});
  };

  // Dynamic labels based on unit selection
  const lengthUnitLabel = unit === "kg" ? "M" : "Inches";
  const lengthSuffix = unit === "kg" ? "m" : "in";
  const areaUnitLabel = unit === "kg" ? "m²" : "sq ft";
  const covUnitLabel = unit === "kg" ? "m²/kg" : "sq ft/lb";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            <Calculator className="w-4 h-4" />
            Professional Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            POWDER COATING COVERAGE CALCULATOR
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            This calculator generates estimates for powder coating coverage and
            material requirements with professional accuracy
          </p>

          <button
            onClick={() => setShowHelp(!showHelp)}
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
            How To Use Calculator?
          </button>
        </div>

        {/* Help Section */}
        {showHelp && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-blue-900 mb-4">
              How to Use the Calculator:
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <h4 className="font-semibold mb-2">Basic Mode:</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Select your preferred unit (Kg/Meters or Lb/Inches)</li>
                  <li>Uses standard industry 2 mils thickness</li>
                  <li>Assumes 60% transfer efficiency</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Advanced Mode:</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Customize coating thickness (in mils)</li>
                  <li>Adjust transfer efficiency (1-100%)</li>
                  <li>Set specific gravity of powder</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Panel - Input */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-[10px]">
              <h2 className="text-base sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-600" />
                Input Parameters
              </h2>

              {/* Unit Toggle */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm ${unit === "kg" ? "text-blue-600 font-bold" : "text-gray-600"}`}
                >
                  Kg
                </span>
                <button
                  onClick={() => {
                    setUnit(unit === "kg" ? "lb" : "kg");
                    setResults(null); // Clear results on unit change
                  }}
                  className={`relative w-12 h-6 sm:h-8 rounded-full transition-all duration-300 ${
                    unit === "kg" ? "bg-blue-600" : "bg-gray-400"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 sm:w-6 sm:h-6 bg-white rounded-full shadow-md transition-all duration-300 ${
                      unit === "kg" ? "left-1" : "left-7 sm:left-5"
                    }`}
                  />
                </button>
                <span
                  className={`text-sm ${unit === "lb" ? "text-blue-600 font-bold" : "text-gray-600"}`}
                >
                  lb
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {/* Advanced Mode Toggle */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <input
                  type="checkbox"
                  id="advanced"
                  checked={advancedMode}
                  onChange={(e) => setAdvancedMode(e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                />
                <label
                  htmlFor="advanced"
                  className="text-sm font-medium text-gray-700 cursor-pointer"
                >
                  Advanced Calculator
                </label>
              </div>

              {/* Basic Inputs */}
              <InputField
                label={`Length in ${lengthUnitLabel} (#)`}
                value={length}
                onChange={(e) => setLength(e.target.value)}
                error={errors.length}
                placeholder={`Enter length`}
                suffix={lengthSuffix}
              />

              <InputField
                label={`Width in ${lengthUnitLabel} (#)`}
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                error={errors.width}
                placeholder={`Enter width`}
                suffix={lengthSuffix}
              />

              {/* Advanced Inputs */}
              {advancedMode && (
                <div className="space-y-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    Advanced Settings
                  </h3>

                  <InputField
                    label="Coating Thickness (mils)"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    error={errors.thickness}
                    placeholder="2.0"
                    suffix="mils"
                    step="0.1"
                  />

                  <InputField
                    label="Transfer Efficiency (%)"
                    value={efficiency}
                    onChange={(e) => setEfficiency(e.target.value)}
                    error={errors.efficiency}
                    placeholder="60"
                    suffix="%"
                  />

                  <InputField
                    label="Powder Specific Gravity"
                    value={specificGravity}
                    onChange={(e) => setSpecificGravity(e.target.value)}
                    error={errors.specificGravity}
                    placeholder="1.5"
                    suffix="sg"
                    step="0.1"
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <button
                  onClick={calculateCoverage}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Calculator className="w-5 h-5" />
                  CALCULATE
                </button>

                <button
                  onClick={resetCalculator}
                  className="flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-6 py-4 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200"
                >
                  <RotateCcw className="w-5 h-5" />
                  RESET
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              Results
            </h2>

            {results ? (
              <div className="space-y-6">
                {/* Main Results */}
                <div className="grid gap-6">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Ruler className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold text-blue-900">
                        Surface Area
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-blue-600">
                      {results.area}{" "}
                      <span className="text-xl">{areaUnitLabel}</span>
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Package className="w-5 h-5 text-green-600" />
                      <h3 className="font-semibold text-green-900">
                        Powder Needed (rounded)
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-green-600">
                      {results.powderNeeded}{" "}
                      <span className="text-xl uppercase">{unit}</span>
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Layers className="w-5 h-5 text-purple-600" />
                      <h3 className="font-semibold text-purple-900">
                        Coverage Rate
                      </h3>
                    </div>
                    <p className="text-3xl font-bold text-purple-600">
                      {results.coverageRate}{" "}
                      <span className="text-xl">{covUnitLabel}</span>
                    </p>
                  </div>
                </div>

                {/* Calculation Details */}
                {advancedMode && (
                  <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      Calculation Parameters Used:
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Thickness:</span>
                        <span className="font-medium ml-2">
                          {results.thickness} mils
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Efficiency:</span>
                        <span className="font-medium ml-2">
                          {results.efficiency}%
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Specific Gravity:</span>
                        <span className="font-medium ml-2">
                          {results.specificGravity}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Formula Standard:</span>
                        <span className="font-medium ml-2 text-xs">
                          192.3 sq ft/lb
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tips */}
                <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border border-yellow-200">
                  <h3 className="font-semibold text-yellow-900 mb-3">
                    💡 Pro Tips:
                  </h3>
                  <ul className="space-y-2 text-sm text-yellow-800">
                    <li>
                      • Always order 10-15% extra powder to account for waste
                      and touch-ups.
                    </li>
                    <li>
                      • Transfer efficiency varies heavily by equipment and
                      operator skill (usually 30-80%).
                    </li>
                    <li>• Complex geometries may require additional powder.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <Calculator className="w-16 h-16 mb-4 text-gray-300" />
                <p className="text-lg text-center px-4">
                  Enter dimensions and click calculate to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowderCoatingCalculator;
