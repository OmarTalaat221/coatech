"use client";

import React, { useCallback, useMemo, useState, memo } from "react";
import { toast } from "react-toastify";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "antd";

import { handleCheckEmail } from "@/features/authSlice";
import { handleCreateQuote } from "@/features/quotationsSlice";

const LS_KEY = "COATECH_USER_DATA";

const DEFAULT_FORM = {
  email: "",
  password: "",
  phone: "",
  user_name: "",
  company_name: "",
  notes: "",
  address: "",
  city: "",
  region: "",
};

const REQUIRED_FIELDS = {
  email: "Email",
  phone: "Phone",
  user_name: "Name",
  company_name: "Company Name",
  address: "Address",
  city: "City",
  region: "Country",
  password: "Password",
};

// Storage utilities
const storage = {
  read: () => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  write: (data) => {
    if (typeof window === "undefined") return;
    const { password, ...safe } = data;
    localStorage.setItem(LS_KEY, JSON.stringify(safe));
  },

  clear: () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(LS_KEY);
  },
};

// ✅ Email validation helper
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// ✅ InputField component OUTSIDE main component
const InputField = memo(function InputField({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  isRequired,
  disabled,
  className = "",
}) {
  const hasError = touched && error;

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="text-sm font-medium text-slate-700">
        {label} {isRequired && <span className="text-red-600">*</span>}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          w-full rounded-xl border px-3 py-2 text-sm text-slate-900 
          shadow-sm outline-none transition bg-white
          ${
            hasError
              ? "border-red-300 focus:border-red-400 focus:ring-red-100"
              : "border-slate-200 focus:border-red-400 focus:ring-red-100"
          }
          focus:ring-4 disabled:bg-slate-50 disabled:cursor-not-allowed
        `}
      />
      {hasError && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
});

export default function UserForm({
  activeStep,
  setActiveStep,
  open,
  setOpen,
  handleSubmitSummary,
}) {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state?.auth);

  const [userExist, setUserExist] = useState(null);
  const [emailChecking, setEmailChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Initialize form data from localStorage
  const [formData, setFormData] = useState(() => {
    const saved = storage.read();
    return saved ? { ...DEFAULT_FORM, ...saved } : DEFAULT_FORM;
  });

  // ✅ Simple input change handler
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      if (name !== "password") {
        storage.write(updated);
      }

      return updated;
    });

    setErrors((prev) => ({ ...prev, [name]: null }));

    // Reset userExist when email changes
    if (name === "email") {
      setUserExist(null);
    }
  }, []);

  // ✅ Handle phone change separately
  const handlePhoneChange = useCallback((value) => {
    setFormData((prev) => {
      const updated = { ...prev, phone: value || "" };
      storage.write(updated);
      return updated;
    });
    setErrors((prev) => ({ ...prev, phone: null }));
  }, []);

  // ✅ Check email with BUTTON click
  const handleCheckEmailClick = useCallback(async () => {
    const email = formData.email;

    // Validate email
    if (!email) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
      setTouched((prev) => ({ ...prev, email: true }));
      toast.error("Please enter your email");
      return;
    }

    if (!isValidEmail(email)) {
      setErrors((prev) => ({ ...prev, email: "Invalid email format" }));
      setTouched((prev) => ({ ...prev, email: true }));
      toast.error("Please enter a valid email");
      return;
    }

    setEmailChecking(true);
    setErrors({});

    try {
      const res = await dispatch(
        handleCheckEmail({ body: { email } })
      ).unwrap();

      if (res?.message === "Found" && res?.data) {
        setUserExist(true);

        // ✅ Fill form with user data - empty string if null/undefined
        setFormData({
          email: res?.data?.user_email || email,
          phone: res?.data?.phone || "",
          user_name: res?.data?.user_name || "",
          address: res?.data?.address || "",
          region: res?.data?.country || "",
          company_name: res?.data?.company || "",
          city: res?.data?.city || "",
          notes: "",
          password: "",
        });

        toast.success("Welcome back! Your information has been loaded.");
      } else {
        setUserExist(false);
        // Clear all inputs except email
        setFormData({
          ...DEFAULT_FORM,
          email: formData.email,
        });

        storage.clear();
        toast.info("New customer - please fill in your details.");
      }
    } catch (err) {
      console.error("Email check error:", err);

      // ✅ Handle 404 - User not found - Clear all fields except email
      if (
        err?.status === 404 ||
        err?.message === "User not found" ||
        err?.response?.status === 404 ||
        err?.data?.message === "User not found"
      ) {
        setUserExist(false);

        // Clear all inputs except email
        setFormData({
          ...DEFAULT_FORM,
          email: formData.email,
        });

        storage.clear();
        toast.info("New customer - please fill in your details.");
      } else {
        // Other errors
        toast.error(err?.message || "Error checking email. Please try again.");
        setUserExist(null);
      }
    } finally {
      setEmailChecking(false);
    }
  }, [formData.email, dispatch]);

  // ✅ Generic blur handler for validation
  const handleBlur = useCallback(
    (fieldName) => {
      setTouched((prev) => ({ ...prev, [fieldName]: true }));

      if (
        userExist === false &&
        REQUIRED_FIELDS[fieldName] &&
        !formData[fieldName]
      ) {
        setErrors((prev) => ({
          ...prev,
          [fieldName]: `${REQUIRED_FIELDS[fieldName]} is required`,
        }));
      }
    },
    [formData, userExist]
  );

  // ✅ Validate entire form before submit
  const validateForm = useCallback(() => {
    if (userExist === true) {
      if (!formData.email) {
        setErrors({ email: "Email is required" });
        return false;
      }
      return true;
    }

    if (userExist === false) {
      const newErrors = {};

      for (const [field, label] of Object.entries(REQUIRED_FIELDS)) {
        if (!formData[field]) {
          newErrors[field] = `${label} is required`;
        }
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setTouched(
          Object.keys(REQUIRED_FIELDS).reduce(
            (acc, field) => ({ ...acc, [field]: true }),
            {}
          )
        );
        toast.error("Please fill in all required fields");
        return false;
      }
    }

    if (userExist === null) {
      toast.warn("Please check your email first");
      return false;
    }

    return true;
  }, [formData, userExist]);

  // ✅ Handle form submission
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      setSubmitting(true);

      storage.write(formData);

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
          storage.clear();

          setFormData(DEFAULT_FORM);
          setUserExist(null);
          setErrors({});
          setTouched({});
          setActiveStep(0);
          setOpen(false);
        } else {
          toast.error(res?.message || "Submission failed");
        }
      } catch (error) {
        console.error("Submit error:", error);
        toast.error(
          error?.message || "An error occurred while submitting the quote."
        );
      } finally {
        setSubmitting(false);
      }
    },
    [formData, validateForm, dispatch, setActiveStep, setOpen]
  );

  // ✅ Handle modal close
  const handleCancel = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  // ✅ Reset form when modal opens
  const handleAfterOpen = useCallback(() => {
    const saved = storage.read();
    if (saved) {
      setFormData((prev) => ({ ...prev, ...saved }));
    }
    // Reset states
    setUserExist(null);
    setErrors({});
    setTouched({});
  }, []);

  // ✅ Customer badge
  const customerBadge = useMemo(() => {
    if (emailChecking) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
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
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Checking...
        </span>
      );
    }

    if (userExist === true) {
      return (
        <span className="inline-flex items-center rounded-full border border-green-100 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          ✓ Existing customer
        </span>
      );
    }

    if (userExist === false) {
      return (
        <span className="inline-flex items-center rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
          ★ New customer
        </span>
      );
    }

    return (
      <span className="inline-flex items-center rounded-full border border-slate-100 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
        Enter email & check
      </span>
    );
  }, [userExist, emailChecking]);

  const isNewUser = userExist === false;
  const isExistingUser = userExist === true;
  const isButtonDisabled = submitting || emailChecking;
  const canShowFields = isNewUser || isExistingUser;

  return (
    <Modal
      footer={null}
      open={open}
      onCancel={handleCancel}
      afterOpenChange={(visible) => visible && handleAfterOpen()}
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
                {isExistingUser
                  ? "Welcome back! Review your information below."
                  : isNewUser
                    ? "Please fill in all required fields."
                    : "Enter your email and click Check to continue."}
              </p>
            </div>
            {customerBadge}
          </div>

          {/* Body */}
          <div className="px-5 py-5 sm:px-6 sm:py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email with Check Button */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Email <span className="text-red-600">*</span>
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      disabled={emailChecking}
                      className={`
                        w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 
                        shadow-sm outline-none transition bg-white
                        ${
                          touched.email && errors.email
                            ? "border-red-300 focus:border-red-400 focus:ring-red-100"
                            : userExist === true
                              ? "border-green-300"
                              : userExist === false
                                ? "border-orange-300"
                                : "border-slate-200 focus:border-red-400 focus:ring-red-100"
                        }
                        focus:ring-4 disabled:bg-slate-50
                      `}
                    />
                    {/* Status icon inside input */}
                    {userExist === true && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg
                          className="h-5 w-5 text-green-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                    {userExist === false && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg
                          className="h-5 w-5 text-orange-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* ✅ Check Button */}
                  <button
                    type="button"
                    onClick={handleCheckEmailClick}
                    disabled={emailChecking || !formData.email}
                    className={`
                      px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition
                      flex items-center gap-2 min-w-[100px] justify-center
                      ${
                        emailChecking
                          ? "bg-blue-100 text-blue-700 cursor-wait"
                          : "bg-[#E82F3C] text-white hover:bg-[#d12936] active:scale-[0.98]"
                      }
                      disabled:opacity-50 disabled:cursor-not-allowed
                      focus:outline-none focus:ring-4 focus:ring-red-200
                    `}
                  >
                    {emailChecking ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                        >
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
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        <span>Checking</span>
                      </>
                    ) : (
                      <>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          />
                        </svg>
                        <span>Check</span>
                      </>
                    )}
                  </button>
                </div>

                {touched.email && errors.email && (
                  <p className="text-xs text-red-600">{errors.email}</p>
                )}

                {/* Status message */}
                <p className="text-xs text-slate-400">
                  {userExist === true
                    ? "✓ Account found - your details have been loaded"
                    : userExist === false
                      ? "★ New customer - please complete all fields below"
                      : "Enter your email and click Check to verify your account"}
                </p>
              </div>

              {/* Show remaining fields only after email check */}
              {canShowFields && (
                <>
                  <InputField
                    name="user_name"
                    label="Name"
                    placeholder="Full name"
                    value={formData.user_name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("user_name")}
                    error={errors.user_name}
                    touched={touched.user_name}
                    isRequired={isNewUser}
                  />

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Phone{" "}
                      {isNewUser && <span className="text-red-600">*</span>}
                    </label>
                    <div
                      className={`
                        rounded-xl border px-3 py-2 shadow-sm transition bg-white
                        ${
                          touched.phone && errors.phone
                            ? "border-red-300"
                            : "border-slate-200"
                        }
                        focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100
                      `}
                    >
                      <PhoneInput
                        defaultCountry="EG"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        onBlur={() => handleBlur("phone")}
                        className="!w-full !border-0 !p-0 !shadow-none !outline-none"
                      />
                    </div>
                    {touched.phone && errors.phone && (
                      <p className="text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Password - only for new users */}
                  {isNewUser && (
                    <InputField
                      name="password"
                      label="Password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={() => handleBlur("password")}
                      error={errors.password}
                      touched={touched.password}
                      isRequired={true}
                    />
                  )}

                  <InputField
                    name="company_name"
                    label="Company Name"
                    placeholder="Company / Organization"
                    value={formData.company_name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("company_name")}
                    error={errors.company_name}
                    touched={touched.company_name}
                    isRequired={isNewUser}
                  />

                  <InputField
                    name="address"
                    label="Address"
                    placeholder="Street, building, etc."
                    value={formData.address}
                    onChange={handleChange}
                    onBlur={() => handleBlur("address")}
                    error={errors.address}
                    touched={touched.address}
                    isRequired={isNewUser}
                    className="md:col-span-2"
                  />

                  <InputField
                    name="city"
                    label="City"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    onBlur={() => handleBlur("city")}
                    error={errors.city}
                    touched={touched.city}
                    isRequired={isNewUser}
                  />

                  <InputField
                    name="region"
                    label="Country"
                    placeholder="Country / Region"
                    value={formData.region}
                    onChange={handleChange}
                    onBlur={() => handleBlur("region")}
                    error={errors.region}
                    touched={touched.region}
                    isRequired={isNewUser}
                  />

                  {/* Notes */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-slate-700">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="min-h-[110px] w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                                 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      placeholder="Any additional notes..."
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-2 border-t border-slate-200 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={handleCancel}
              className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition
                         hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
              disabled={isButtonDisabled}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isButtonDisabled || !canShowFields}
              className="w-full sm:w-auto sm:ml-auto rounded-xl bg-[#E82F3C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition
                         hover:bg-[#e82f3bc1] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-red-200
                         disabled:opacity-50 disabled:cursor-not-allowed"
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
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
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
