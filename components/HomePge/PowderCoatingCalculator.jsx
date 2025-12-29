"use client";

import React, { useState, useEffect } from "react";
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

const InputField = ({ label, value, onChange, error, placeholder, suffix }) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-gray-700">{label}</label>
    <div className="relative">
      <input
        type="number"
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
  const [thickness, setThickness] = useState("60"); // microns
  const [efficiency, setEfficiency] = useState("65"); // percentage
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
    const t = advancedMode ? parseFloat(thickness) : 60; // default 60 microns
    const eff = advancedMode ? parseFloat(efficiency) : 65; // default 65%
    const sg = advancedMode ? parseFloat(specificGravity) : 1.5; // default 1.5

    // Calculate area in square meters
    const area = l * w;

    // Calculate powder needed in grams
    // Formula: (Area × Thickness × Specific Gravity) / (Efficiency / 100)
    const powderNeededGrams = (area * t * sg) / (eff / 100);

    // Convert to kg or lb
    let powderNeeded;
    if (unit === "kg") {
      powderNeeded = powderNeededGrams / 1000;
    } else {
      powderNeeded = powderNeededGrams / 453.592; // grams to pounds
    }

    // Calculate coverage rate
    const coverageRate = area / (powderNeededGrams / 1000); // sqm per kg

    setResults({
      area: area.toFixed(2),
      powderNeeded: powderNeeded.toFixed(3),
      coverageRate: coverageRate.toFixed(2),
      thickness: t,
      efficiency: eff,
      specificGravity: sg,
    });
  };

  const resetCalculator = () => {
    setLength("");
    setWidth("");
    setThickness("60");
    setEfficiency("65");
    setSpecificGravity("1.5");
    setResults(null);
    setErrors({});
  };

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
                  <li>Enter length and width in meters</li>
                  <li>Uses standard 60 micron thickness</li>
                  <li>Assumes 65% transfer efficiency</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Advanced Mode:</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Customize coating thickness (microns)</li>
                  <li>Adjust transfer efficiency (30-80%)</li>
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
                <span className="text-sm text-gray-600">Kg</span>
                <button
                  onClick={() => setUnit(unit === "kg" ? "lb" : "kg")}
                  className={`relative w-10 h-6 sm:h-8 rounded-full transition-all duration-300 ${
                    unit === "kg" ? "bg-blue-600" : "bg-gray-400"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 sm:w-6 sm:h-6 bg-white rounded-full shadow-md transition-all duration-300 ${
                      unit === "kg" ? "left-1" : "left-9"
                    }`}
                  />
                </button>
                <span className="text-sm text-gray-600">lb</span>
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
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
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
                label="Length in M (#)"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                error={errors.length}
                placeholder="Enter length"
                suffix="m"
              />

              <InputField
                label="Width in M (#)"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                error={errors.width}
                placeholder="Enter width"
                suffix="m"
              />

              {/* Advanced Inputs */}
              {advancedMode && (
                <div className="space-y-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    Advanced Settings
                  </h3>

                  <InputField
                    label="Coating Thickness (microns)"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    error={errors.thickness}
                    placeholder="60"
                    suffix="μm"
                  />

                  <InputField
                    label="Transfer Efficiency (%)"
                    value={efficiency}
                    onChange={(e) => setEfficiency(e.target.value)}
                    error={errors.efficiency}
                    placeholder="65"
                    suffix="%"
                  />

                  <InputField
                    label="Powder Specific Gravity"
                    value={specificGravity}
                    onChange={(e) => setSpecificGravity(e.target.value)}
                    error={errors.specificGravity}
                    placeholder="1.5"
                    suffix="g/cm³"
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
                      {results.area} m²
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
                      {results.powderNeeded} {unit}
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
                      {results.coverageRate} m²/kg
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
                          {results.thickness} μm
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
                          {results.specificGravity} g/cm³
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Unit:</span>
                        <span className="font-medium ml-2">
                          {unit.toUpperCase()}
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
                      and touch-ups
                    </li>
                    <li>
                      • Transfer efficiency varies by equipment and operator
                      skill (30-80%)
                    </li>
                    <li>• Complex geometries may require additional powder</li>
                    <li>• Consider primer requirements for better adhesion</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <Calculator className="w-16 h-16 mb-4 text-gray-300" />
                <p className="text-lg">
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
