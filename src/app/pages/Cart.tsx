import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { fetchProducts } from "../api";
import { motion } from "motion/react";
import { X, ArrowRight } from "lucide-react";

export const Cart = () => {
  const { cart, loading, removeItem } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error);
  }, []);

  const cartItems = cart.items
    .map((item) => {
      const product = products.find(
        (p) => p.id === item.productId,
      );
      return { ...item, product };
    })
    .filter((item) => item.product);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (loading || products.length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-black border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[70vh] px-4 text-center bg-white">
        <h2 className="text-3xl font-['Playfair_Display'] text-black mb-6">
          Your Bag is Empty
        </h2>
        <p className="text-gray-500 font-['Inter'] max-w-sm mb-10 leading-relaxed">
          Discover our curated collection of exceptional pieces
          to begin your journey.
        </p>
        <Link
          to="/shop"
          className="group flex items-center bg-black text-white px-8 py-4 font-['Inter'] text-xs font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
        >
          Explore Collection
          <ArrowRight
            size={16}
            className="ml-3 group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-grow bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-4xl font-['Playfair_Display'] text-black mb-16 text-center">
          Shopping Bag
        </h1>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3">
            <div className="hidden sm:grid grid-cols-12 gap-4 border-b border-black pb-4 mb-8 text-xs font-['Inter'] tracking-[0.2em] uppercase text-gray-500">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">
                Quantity
              </div>
              <div className="col-span-3 text-right">Total</div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-12 sm:space-y-8"
            >
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col sm:grid sm:grid-cols-12 gap-6 sm:gap-4 items-center border-b border-gray-200 pb-8 sm:pb-8"
                >
                  <div className="col-span-6 flex w-full gap-6">
                    <Link
                      to={`/shop/${item.productId}`}
                      className="w-24 h-32 flex-shrink-0 bg-gray-50 overflow-hidden group relative"
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                    </Link>
                    <div className="flex flex-col justify-center">
                      <Link
                        to={`/shop/${item.productId}`}
                        className="text-base font-['Playfair_Display'] text-black mb-1 hover:text-gray-600 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-400 font-['Inter'] tracking-[0.2em] uppercase mb-4">
                        {item.product.category}
                      </p>
                      <button
                        onClick={() =>
                          removeItem(item.productId)
                        }
                        className="text-xs text-gray-400 font-['Inter'] hover:text-black flex items-center transition-colors self-start border-b border-transparent hover:border-black"
                      >
                        <X size={12} className="mr-1" /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="col-span-3 w-full sm:w-auto flex justify-between sm:justify-center items-center">
                    <span className="sm:hidden text-xs text-gray-400 font-['Inter'] uppercase tracking-widest">
                      Quantity:
                    </span>
                    <span className="font-['Inter'] text-sm">
                      {item.quantity}
                    </span>
                  </div>

                  <div className="col-span-3 w-full sm:w-auto flex justify-between sm:justify-end items-center">
                    <span className="sm:hidden text-xs text-gray-400 font-['Inter'] uppercase tracking-widest">
                      Total:
                    </span>
                    <span className="font-['Inter'] text-sm text-black">
                      $
                      {(
                        item.product.price * item.quantity
                      ).toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 border border-gray-100 shadow-sm sticky top-32">
              <h2 className="text-xl font-['Playfair_Display'] text-black mb-8 pb-4 border-b border-gray-100">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm font-['Inter'] text-gray-600 mb-8 pb-6 border-b border-gray-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>
                    ${subtotal.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-xs tracking-widest uppercase">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span className="text-xs tracking-widest uppercase">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-lg font-['Playfair_Display'] text-black mb-10">
                <span>Estimated Total</span>
                <span>${subtotal.toLocaleString("en-US")}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full flex items-center justify-center bg-black text-white px-8 py-4 font-['Inter'] text-xs font-semibold tracking-widest uppercase hover:bg-gray-800 transition-colors"
              >
                Proceed to Checkout
              </button>

              <div className="mt-8 text-center text-xs text-gray-400 font-['Inter'] flex flex-col items-center gap-2">
                <p>Secure SSL Encrypted Checkout</p>
                <div className="flex space-x-2">
                  <div className="w-8 h-5 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    Visa
                  </div>
                  <div className="w-8 h-5 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    MC
                  </div>
                  <div className="w-8 h-5 border border-gray-200 rounded flex items-center justify-center bg-gray-50">
                    Amex
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};