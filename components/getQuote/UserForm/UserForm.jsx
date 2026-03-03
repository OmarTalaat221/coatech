"use client";

import React, { useCallback, useState, memo, useEffect } from "react";
import { toast } from "react-toastify";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useDispatch } from "react-redux";
import { Modal } from "antd";
import { useRouter } from "next/navigation";

import { handleCreateQuote } from "@/features/quotationsSlice";

const USER_KEY = "user";

const DEFAULT_FORM = {
  email: "",
  phone: "",
  user_name: "",
  company_name: "",
  notes: "",
  address: "",
  city: "",
  region: "",
};

const DEFAULT_ERRORS = {
  email: "",
  phone: "",
  user_name: "",
  address: "",
  city: "",
  region: "",
};

// ✅ Get user from localStorage
const getLoggedInUser = () => {
  if (typeof window === "undefined") return null;
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    return user?.user_email ? user : null;
  } catch {
    return null;
  }
};

// ✅ InputField component - updated with error
const InputField = memo(function InputField({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled,
  className = "",
  required = false,
  error = "",
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full rounded-xl border px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition bg-white focus:border-red-400 focus:ring-4 focus:ring-red-100 disabled:bg-slate-50 disabled:cursor-not-allowed ${
          error ? "border-red-400" : "border-slate-200"
        }`}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
});

export default function UserForm({ activeStep, setActiveStep, open, setOpen }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState(DEFAULT_ERRORS);

  // ✅ Check localStorage when modal opens
  useEffect(() => {
    if (open) {
      const user = getLoggedInUser();

      if (user) {
        setIsLoggedIn(true);
        setFormData({
          email: user?.user_email || "",
          phone: user?.phone || "",
          user_name: user?.user_name || "",
          address: user?.address || "",
          region: user?.country || "",
          company_name: user?.company || "",
          city: user?.city || "",
          notes: "",
        });
        setErrors(DEFAULT_ERRORS);
      } else {
        setIsLoggedIn(false);
        setFormData(DEFAULT_FORM);
        setErrors(DEFAULT_ERRORS);
      }
    }
  }, [open]);

  // ✅ Validation function
  const validate = useCallback(() => {
    const newErrors = { ...DEFAULT_ERRORS };
    let isValid = true;

    if (!formData.email?.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    if (!formData.user_name?.trim()) {
      newErrors.user_name = "Name is required";
      isValid = false;
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = "Phone is required";
      isValid = false;
    }

    if (!formData.address?.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    }

    if (!formData.city?.trim()) {
      newErrors.city = "City is required";
      isValid = false;
    }

    if (!formData.region?.trim()) {
      newErrors.region = "Country is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData]);

  // ✅ Handle input change - clear error on change
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  // ✅ Handle phone change - clear error on change
  const handlePhoneChange = useCallback((value) => {
    setFormData((prev) => ({ ...prev, phone: value || "" }));
    setErrors((prev) => ({ ...prev, phone: "" }));
  }, []);

  // ✅ Handle submit with validation
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // ✅ Validate before submit
      if (!validate()) {
        toast.error("Please fill in all required fields");
        return;
      }

      setSubmitting(true);

      const selectedPanels =
        JSON.parse(localStorage.getItem("COATECH_CART_ITEMS")) || [];

      const payload = {
        ...formData,
        ...(selectedPanels?.length > 0 && {
          product_ids: selectedPanels.map((item) => ({
            id: item?.id,
            quantity: item?.formData?.quantity,
            type: item?.formData?.type,
            props: JSON.stringify(item),
          })),
        }),
      };

      try {
        const res = await dispatch(
          handleCreateQuote({ body: payload })
        ).unwrap();

        if (res?.message === "Quote created successfully") {
          toast.success(res?.message);
          localStorage.removeItem("COATECH_CART_ITEMS");
          setFormData(DEFAULT_FORM);
          setErrors(DEFAULT_ERRORS);
          setActiveStep(0);
          setOpen(false);
        } else {
          toast.error(res?.message || "Submission failed");
        }
      } catch (error) {
        console.error("Submit error:", error);
        toast.error(error?.message || "An error occurred.");
      } finally {
        setSubmitting(false);
      }
    },
    [formData, dispatch, setActiveStep, setOpen, validate]
  );

  // ✅ Handle modal close
  const handleCancel = useCallback(() => {
    setErrors(DEFAULT_ERRORS);
    setOpen(false);
  }, [setOpen]);

  // ✅ Go to login
  const goToLogin = useCallback(() => {
    setOpen(false);
    sessionStorage.setItem("REDIRECT_AFTER_LOGIN", window.location.pathname);
    router.push("/login");
  }, [router, setOpen]);

  // ✅ Go to signup
  const goToSignup = useCallback(() => {
    setOpen(false);
    sessionStorage.setItem("REDIRECT_AFTER_LOGIN", window.location.pathname);
    router.push("/signup");
  }, [router, setOpen]);

  if (!isLoggedIn) {
    return (
      <Modal
        footer={null}
        open={open}
        onCancel={handleCancel}
        className="!w-full sm:!w-[420px] !max-w-[95vw]"
        destroyOnClose={false}
      >
        <div className="py-6 px-2 text-center">
          <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>

          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Login Required
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Please login or create an account to submit your quote.
          </p>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={goToLogin}
              className="w-full rounded-xl bg-[#E82F3C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d12936] focus:outline-none focus:ring-4 focus:ring-red-200"
            >
              Login
            </button>

            <button
              type="button"
              onClick={goToSignup}
              className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
            >
              Create Account
            </button>
          </div>

          <button
            type="button"
            onClick={handleCancel}
            className="mt-4 text-sm text-slate-400 hover:text-slate-600 transition"
          >
            Cancel
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      footer={null}
      open={open}
      onCancel={handleCancel}
      className="!w-full sm:!w-[720px] !max-w-[95vw]"
      destroyOnClose={false}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                Customer Details
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Review your information and add any notes.
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-5 sm:px-6 sm:py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                disabled={true}
                required={true}
                error={errors.email}
                className="md:col-span-2"
              />

              <InputField
                name="user_name"
                label="Name"
                placeholder="Full name"
                value={formData.user_name}
                onChange={handleChange}
                required={true}
                error={errors.user_name}
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Phone <span className="text-red-500">*</span>
                </label>
                <div
                  className={`rounded-xl border px-3 py-2 shadow-sm bg-white focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100 ${
                    errors.phone ? "border-red-400" : "border-slate-200"
                  }`}
                >
                  <PhoneInput
                    defaultCountry="EG"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="!w-full !border-0 !p-0 !shadow-none !outline-none"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <span>⚠</span> {errors.phone}
                  </p>
                )}
              </div>

              <InputField
                name="company_name"
                label="Company Name"
                placeholder="Company / Organization"
                value={formData.company_name}
                onChange={handleChange}
              />

              <InputField
                name="address"
                label="Address"
                placeholder="Street, building, etc."
                value={formData.address}
                onChange={handleChange}
                required={true}
                error={errors.address}
                className="md:col-span-2"
              />

              <InputField
                name="city"
                label="City"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required={true}
                error={errors.city}
              />

              <InputField
                name="region"
                label="Country"
                placeholder="Country / Region"
                value={formData.region}
                onChange={handleChange}
                required={true}
                error={errors.region}
              />

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="min-h-[100px] w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  placeholder="Any additional notes..."
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-2 border-t border-slate-200 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={handleCancel}
              disabled={submitting}
              className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto sm:ml-auto rounded-xl bg-[#E82F3C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d12936] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                "Submit Quote"
              )}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
