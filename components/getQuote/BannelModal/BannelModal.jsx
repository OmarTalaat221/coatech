"use client";
import { Modal, Switch } from "antd";
import React, { useState, useEffect } from "react";
import { GLOSS_LEVEL, RAL_FINISH, POWDER_TYPES } from "@/utils/data";
import { toast } from "react-toastify";

export default function BannelModal({ setActiveStep, open, setOpen, item }) {
  const [formData, setFormData] = useState({
    catelog_name: "",
    color: "",
    powder_type: "",
    finish: "",
    gloss_level: "",
    clear_coats: "",
    type: false, // false for kg, true for lb
    quantity: null,
    comment: "",
  });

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

    if (+quantity <= 0) {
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
      img: item.product_image,
      color: item.color,
      type: type ? "lb" : "kg",
      formData: { ...formData },
      quantity: 1,
    };

    const existingCartItems =
      JSON.parse(localStorage.getItem("COATECH_CART_ITEMS")) || [];
    const existingItemIndex = existingCartItems.findIndex(
      (cartItem) => cartItem.id === banelObject.id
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

    setFormData({
      catelog_name: "",
      color: "",
      powder_type: "",
      finish: "",
      gloss_level: "",
      clear_coats: "",
      type: false,
      quantity: "",
      comment: "",
    });

    setOpen(false);
  }

  useEffect(() => {
    console.log(item);
  }, [item]);

  return (
    <div>
      <Modal
        footer={null}
        width={"800px"}
        open={open}
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
          <div className="w-fit">
            <img src={item?.product_image} className="object-cover" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-sm p-5 sm:p-6 space-y-6"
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
            {item?.product_category === "RAL" && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-slate-800">
                    RAL Specifications
                  </p>
                  <p className="text-xs text-slate-500">
                    Required for RAL category
                  </p>
                </div>

                <div className="grid grid-cols-1  gap-4">
                  {/* Gloss Level */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Gloss Level
                    </label>
                    <select
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                       focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      value={formData.gloss_level}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          gloss_level: e.target.value,
                        })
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
                      Finish
                    </label>
                    <select
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                       focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      value={formData.finish}
                      onChange={(e) =>
                        setFormData({ ...formData, finish: e.target.value })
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
                      Chemistry
                    </label>
                    <select
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                       focus:border-red-400 focus:ring-4 focus:ring-red-100"
                      value={formData.powder_type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          powder_type: e.target.value,
                        })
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
                className="min-h-[120px] w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                value={formData?.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                placeholder="Write your note here..."
              />
            </div>

            {/* Quantity + Unit Switch */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Weight in {formData.type ? "lb" : "kg"}
                </label>
                <input
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition
                   focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  value={formData?.quantity || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      quantity: +e.target.value,
                    })
                  }
                  type="number"
                  onWheel={(e) => e.target.blur()}
                  placeholder="Quantity"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span
                  className={`text-sm ${
                    !formData.type
                      ? "text-slate-900 font-semibold"
                      : "text-slate-500"
                  }`}
                >
                  Kg
                </span>

                <Switch
                  className="data-[state=checked]:bg-red-600 data-[state=unchecked]:bg-slate-300"
                  checked={formData.type}
                  onChange={(checked) =>
                    setFormData({ ...formData, type: checked })
                  }
                />

                <span
                  className={`text-sm ${
                    formData.type
                      ? "text-slate-900 font-semibold"
                      : "text-slate-500"
                  }`}
                >
                  lb
                </span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#E82F3C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition
               hover:bg-[#e82f3bc1] active:scale-[0.99]
               focus:outline-none focus:ring-4 focus:ring-red-200"
            >
              Add To Quote
            </button>
          </form>
        </div>
      </Modal>
    </div>
  );
}
