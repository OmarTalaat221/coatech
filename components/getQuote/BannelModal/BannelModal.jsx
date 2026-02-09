"use client";
import { Modal, Switch } from "antd";
import React, { useState, useEffect, useCallback } from "react";
import { GLOSS_LEVEL, RAL_FINISH, POWDER_TYPES } from "@/utils/data";
import { toast } from "react-toastify";

// ✅ Default form values - خارج الـ component
const DEFAULT_FORM = {
  catelog_name: "",
  color: "",
  powder_type: "",
  finish: "",
  gloss_level: "",
  clear_coats: "",
  type: false, // false for kg, true for lb
  quantity: null,
  comment: "",
};

export default function BannelModal({ setActiveStep, open, setOpen, item }) {
  const [formData, setFormData] = useState(DEFAULT_FORM);

  // ✅ Reset form when item changes OR modal opens with new item
  useEffect(() => {
    if (open && item?.product_id) {
      // Reset form with item-specific defaults
      setFormData({
        ...DEFAULT_FORM,
        catelog_name: item?.product_name || "",
        color: item?.product_color || "",
      });
    }
  }, [open, item?.product_id]);

  // ✅ Also reset when modal closes
  const handleClose = useCallback(() => {
    setFormData(DEFAULT_FORM);
    setOpen(false);
  }, [setOpen]);

  // ✅ Handle form field changes
  const handleFieldChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    const { quantity, type } = formData;
    const isRAL = item?.product_category === "RAL";

    // RAL-specific validations
    if (isRAL) {
      if (!formData?.gloss_level) {
        toast.warn("Please select gloss level first!");
        return;
      }

      if (!formData?.finish) {
        toast.warn("Please select finish first!");
        return;
      }

      if (!formData?.powder_type) {
        toast.warn("Please select Chemistry first!");
        return;
      }
    }

    if (!quantity || +quantity <= 0) {
      toast.warn("Please enter a positive quantity");
      return;
    }

    let isValid = false;

    if (!type) {
      isValid = +quantity % 25 === 0;
    } else {
      const mod = +quantity % 55.116;
      isValid = mod < 0.01 || mod > 55.106;
    }

    if (!isValid) {
      toast.warn(
        `Please enter a quantity that is a multiple of ${
          !type ? "25" : "55.116"
        } (${!type ? "KG" : "LB"})`
      );
      return;
    }

    const banelObject = {
      id: item.product_id,
      name: item.product_name,
      img: item.product_image,
      color: item.product_color,
      category: item.product_category,
      type: type ? "lb" : "kg",
      formData: { ...formData },
      quantity: 1,
    };

    const existingCartItems =
      JSON.parse(localStorage.getItem("COATECH_CART_ITEMS")) || [];

    // ✅ Check by id AND formData to allow same product with different specs
    const existingItemIndex = existingCartItems.findIndex(
      (cartItem) =>
        cartItem.id === banelObject.id &&
        JSON.stringify(cartItem.formData) ===
          JSON.stringify(banelObject.formData)
    );

    let updatedCartItems;
    if (existingItemIndex !== -1) {
      updatedCartItems = existingCartItems.map((cartItem, index) =>
        index === existingItemIndex
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      updatedCartItems = [...existingCartItems, banelObject];
    }

    localStorage.setItem(
      "COATECH_CART_ITEMS",
      JSON.stringify(updatedCartItems)
    );

    toast.success("Your requested color has been added to your quote.");

    // Reset and close
    setFormData(DEFAULT_FORM);
    setOpen(false);
  }

  const isRAL = item?.product_category === "RAL";

  return (
    <Modal
      footer={null}
      width={800}
      open={open}
      onCancel={handleClose}
      destroyOnClose={true} // ✅ Destroy modal content when closed
      centered
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        {/* Image Section */}
        <div className="flex flex-col items-center gap-3">
          <img
            src={item?.product_image}
            alt={item?.product_name}
            className="w-full max-w-[300px] object-contain rounded-lg"
          />
          <div className="text-center">
            <h4 className="font-semibold text-lg text-slate-900">
              {item?.product_name}
            </h4>
            <p className="text-sm text-slate-500">{item?.product_color}</p>
          </div>
        </div>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-slate-200 bg-white shadow-sm p-5 sm:p-6 space-y-5"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                Add item to quote
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Fill the details below then submit.
              </p>
            </div>

            <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700 border border-red-100">
              {item?.product_category || "Item"}
            </span>
          </div>

          {/* RAL fields */}
          {isRAL && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-slate-800">
                  RAL Specifications
                </p>
                <p className="text-xs text-slate-500">Required for RAL</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {/* Gloss Level */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Gloss Level <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition
                     focus:border-red-400 focus:ring-4 focus:ring-red-100 cursor-pointer"
                    value={formData.gloss_level}
                    onChange={(e) =>
                      handleFieldChange("gloss_level", e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select Gloss Level
                    </option>
                    {GLOSS_LEVEL?.map((it) => (
                      <option key={it?.id} value={it?.name}>
                        {it?.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Finish */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Finish <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition
                     focus:border-red-400 focus:ring-4 focus:ring-red-100 cursor-pointer"
                    value={formData.finish}
                    onChange={(e) =>
                      handleFieldChange("finish", e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select Finish
                    </option>
                    {RAL_FINISH?.map((it) => (
                      <option key={it?.id} value={it?.label}>
                        {it?.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Chemistry */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Chemistry <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition
                     focus:border-red-400 focus:ring-4 focus:ring-red-100 cursor-pointer"
                    value={formData.powder_type}
                    onChange={(e) =>
                      handleFieldChange("powder_type", e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Select Chemistry
                    </option>
                    {POWDER_TYPES?.map((it) => (
                      <option key={it?.id} value={it?.value}>
                        {it?.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Comment */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Comment
            </label>
            <textarea
              className="min-h-[100px] w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
               focus:border-red-400 focus:ring-4 focus:ring-red-100"
              value={formData.comment}
              onChange={(e) => handleFieldChange("comment", e.target.value)}
              placeholder="Write your note here..."
            />
          </div>

          {/* Quantity + Unit Switch */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Weight <span className="text-red-500">*</span>
            </label>

            <div className="flex gap-3 items-stretch">
              {/* Quantity Input */}
              <input
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition
                 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                value={formData.quantity || ""}
                onChange={(e) => {
                  const value = e.target.value;
                  handleFieldChange("quantity", value === "" ? null : +value);
                }}
                type="number"
                min="0"
                onWheel={(e) => e.target.blur()}
                placeholder={`Enter quantity in ${formData.type ? "lb" : "kg"}`}
              />

              {/* ✅ Fixed Unit Toggle */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4">
                <span
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    !formData.type ? "text-red-600" : "text-slate-400"
                  }`}
                  onClick={() => handleFieldChange("type", false)}
                >
                  KG
                </span>

                <Switch
                  checked={formData.type}
                  onChange={(checked) => handleFieldChange("type", checked)}
                  style={{
                    backgroundColor: formData.type ? "#E82F3C" : "#cbd5e1",
                  }}
                />

                <span
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    formData.type ? "text-red-600" : "text-slate-400"
                  }`}
                  onClick={() => handleFieldChange("type", true)}
                >
                  LB
                </span>
              </div>
            </div>

            {/* Helper text */}
            <p className="text-xs text-slate-400">
              {formData.type
                ? "Quantity must be a multiple of 55.116 lb"
                : "Quantity must be a multiple of 25 kg"}
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#E82F3C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition
             hover:bg-[#d12936] active:scale-[0.98]
             focus:outline-none focus:ring-4 focus:ring-red-200"
          >
            Add To Quote
          </button>
        </form>
      </div>
    </Modal>
  );
}
