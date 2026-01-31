"use client";

import React, { useEffect, useRef, useState } from "react";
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
  password: "", // ✅ used for submit only (we won't store it in localStorage)
  phone: "",
  user_name: "",
  company_name: "",
  notes: "",
  address: "",
  city: "",
  region: "",
};

function readUserLS() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeUserLS(data) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LS_KEY, JSON.stringify(data));
}

export default function UserForm({
  activeStep,
  setActiveStep,
  open,
  setOpen,
  handleSubmitSummary,
}) {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state?.auth);

  const [userExist, setUserExist] = useState(null);

  // ✅ 1) Initialize formData from localStorage (first time load)
  const [formData, setFormData] = useState(() => {
    const saved = readUserLS();
    return saved ? { ...DEFAULT_FORM, ...saved } : DEFAULT_FORM;
  });

  // ✅ Prevent overwriting localStorage with initial empty default values on mount
  const skipFirstWrite = useRef(true);

  // ✅ 2) Update localStorage on any changes (and keep it updated)
  // IMPORTANT: don't store password in localStorage (security)
  useEffect(() => {
    if (skipFirstWrite.current) {
      skipFirstWrite.current = false;
      return;
    }
    const { password, ...safe } = formData;
    writeUserLS(safe);
  }, [formData]);

  // ✅ 3) Optional: whenever the modal opens, re-hydrate from localStorage
  useEffect(() => {
    if (!open) return;
    const saved = readUserLS();
    if (saved) {
      setFormData((prev) => ({ ...prev, ...saved }));
    }
  }, [open]);

  const handleEmailBlur = async () => {
    if (!formData.email) return;

    try {
      const res = await dispatch(
        handleCheckEmail({ body: { email: formData.email } })
      ).unwrap();

      if (res?.message === "Found") {
        setUserExist(true);

        const saved = readUserLS(); // latest saved data (company/notes/city/region...)

        setFormData((prev) => ({
          ...DEFAULT_FORM,
          ...saved, // keep previously stored fields
          ...prev, // keep any edits the user already did
          email: res?.data?.user_email || prev.email,
          phone: res?.data?.phone || prev.phone,
          user_name: res?.data?.user_name || prev.user_name,
          address: res?.data?.address || prev.address,
          password: "", // never keep old password
        }));
      } else {
        setUserExist(false);
      }
    } catch (err) {
      toast.error("Error checking email");
      setUserExist(null);
    }
  };

  function handleSubmit(e) {
    e.preventDefault();

    if (userExist === false) {
      const requiredFields = {
        email: "Email",
        phone: "Phone",
        user_name: "User Name",
        company_name: "Company Name",
        address: "Address",
        city: "City",
        region: "Country",
        password: "Password",
      };

      for (const [field, label] of Object.entries(requiredFields)) {
        if (!formData[field]) {
          toast.warn(`Please fill in ${label} field`);
          return; 
        }
      }
    }

    // ✅ Save latest (safe) data before submitting (no password stored)
    const { password, ...safe } = formData;
    writeUserLS(safe);

    const selectedPanels =
      JSON.parse(localStorage.getItem("COATECH_CART_ITEMS")) || [];

    const data_send = {
      ...formData, // includes password only for API submit when new customer
      ...(selectedPanels?.length > 0 && {
        product_ids: selectedPanels.map((item) => ({
          id: item?.id,
          quantity: item?.formData?.quantity,
          type: item?.formData?.type,
          props: JSON.stringify(item),
        })),
      }),
    };

    dispatch(handleCreateQuote({ body: data_send }))
      .unwrap()
      .then((res) => {
        if (res?.message === "Quote created successfully") {
          toast.success(res?.message);

          localStorage.removeItem("COATECH_CART_ITEMS");
          localStorage.removeItem(LS_KEY);

          setActiveStep(0);
          setOpen(false);

          setFormData(DEFAULT_FORM);
          setUserExist(null);
        } else {
          toast.error(res?.message || "Submission failed");
        }
      })
      .catch((e) => {
        console.log(e);
        toast.error("An error occurred while submitting the quote.");
      });
  }

  return (
    <div className="my-6">
      <Modal
        footer={null}
        open={open}
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        className="!w-full sm:!w-[720px] !max-w-[95vw]"
      >
        <form onSubmit={handleSubmit}>
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                  Customer Details
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Please fill in the information below.
                </p>
              </div>

              <span className="inline-flex items-center rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                {userExist === false ? "New customer" : "Existing customer"}
              </span>
            </div>

            {/* Body */}
            <div className="px-5 py-5 sm:px-6 sm:py-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Name{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.user_name}
                    onChange={(e) =>
                      setFormData({ ...formData, user_name: e.target.value })
                    }
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="Full name"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Email{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    onBlur={handleEmailBlur}
                    type="email"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="name@company.com"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Phone{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>

                  <div
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition
                                focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100"
                  >
                    <PhoneInput
                      required={userExist === false}
                      defaultCountry="EG"
                      value={formData.phone}
                      onChange={(value) =>
                        setFormData({ ...formData, phone: value })
                      }
                      className="!w-full !border-0 !p-0 !shadow-none !outline-none"
                    />
                  </div>
                </div>

                {/* Password */}
                {userExist === false && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Password <span className="text-red-600">*</span>
                    </label>
                    <input
                      required
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      type="password"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                                 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      placeholder="••••••••"
                    />
                  </div>
                )}

                {/* Company Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Company Name{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.company_name}
                    onChange={(e) =>
                      setFormData({ ...formData, company_name: e.target.value })
                    }
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="Company / Organization"
                  />
                </div>

                {/* Address */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-700">
                    Address{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="Street, building, etc."
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    City{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="City"
                  />
                </div>

                {/* Country */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Country{" "}
                    {userExist === false && (
                      <span className="text-red-600">*</span>
                    )}
                  </label>
                  <input
                    required={userExist === false}
                    value={formData.region}
                    onChange={(e) =>
                      setFormData({ ...formData, region: e.target.value })
                    }
                    type="text"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="Country / Region"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-700">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="min-h-[110px] w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                               focus:border-red-400 focus:ring-4 focus:ring-red-100"
                    placeholder="Any additional notes..."
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row gap-2 border-t border-slate-200 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition
                           hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto sm:ml-auto rounded-xl bg-[#E82F3C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition
                           hover:bg-[#e82f3bc1] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-red-200"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
