"use client";
import React, { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { Tooltip } from "antd";
import Link from "next/link";

const CartButton = () => {
  const [cartCount, setCartCount] = useState(0);

  // ✅ متابعة الـ Cart من localStorage
  useEffect(() => {
    const updateCart = () => {
      try {
        const cart =
          JSON.parse(localStorage.getItem("COATECH_CART_ITEMS")) || [];
        setCartCount(cart.length);
      } catch {
        setCartCount(0);
      }
    };

    // Initial load
    updateCart();

    // Listen for storage changes
    window.addEventListener("storage", updateCart);

    // Check every second
    const interval = setInterval(updateCart, 1000);

    return () => {
      window.removeEventListener("storage", updateCart);
      clearInterval(interval);
    };
  }, []);

  return (
    <Tooltip title="View Cart">
      <div className="fixed bottom-[10rem] md:bottom-28 right-6 z-50">
        <Link
          href="/get-quote?step=2"
          className="relative flex items-center gap-2 w-14 h-14 rounded-full py-2 px-4 shadow-lg bg-[#e82f3c] hover:bg-[#d12936] text-white transition-all"
          aria-label="View Cart"
        >
          <ShoppingCart className="w-5 h-5 text-[20px]" />
          {/* <span className="font-semibold text-sm">Cart</span> */}

          {/* Badge */}
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 flex items-center justify-center min-w-[22px] h-[22px] px-1 bg-[#092143] text-white text-xs font-bold rounded-full border-2 border-white shadow">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </Tooltip>
  );
};

export default CartButton;
