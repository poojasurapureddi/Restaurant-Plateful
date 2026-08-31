"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "../app/CartContext";

type ExpandedItems = {
  [key: number]: boolean;
};

const EnhancedCart = () => {
  const { cartItems, updateQuantity, removeItem, getTotalPrice } = useCart();
  const [promoCode, setPromoCode] = useState<string>("");
  const [expandedItems, setExpandedItems] = useState<ExpandedItems>({});
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const toggleItemDetails = (id: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save20") {
      setAppliedDiscount(20);
    } else if (promoCode.toLowerCase() === "welcome10") {
      setAppliedDiscount(10);
    } else {
      setAppliedDiscount(0);
    }
  };

  const totalPrice = getTotalPrice();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious items from the menu to get started!</p>
          <Link href="/products">
            <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium">
              Browse Menu
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <h2 className="text-3xl font-bold">Your Cart</h2>
          <p className="text-blue-100 mt-2">{cartItems.length} items in your cart</p>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="p-4">
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="lg:w-48 h-48 lg:h-32 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {item.category}
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                          <p className="text-xs text-gray-500 mb-3">{item.details}</p>

                          <div className="flex items-center gap-4 mb-3">
                            <div className="flex items-center">
                              <span className="text-yellow-400 mr-1">★</span>
                              <span className="text-sm text-gray-600">
                                {item.rating} ({item.reviews} reviews)
                              </span>
                            </div>
                            <button
                              onClick={() => toggleItemDetails(item.id)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              {expandedItems[item.id] ? "Hide Details" : "View Details"}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col lg:items-end gap-3">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-800">
                              ${Number(item.price).toFixed(2)}
                            </div>
                            <div className="text-sm text-gray-500">per item</div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="flex items-center bg-gray-100 rounded-lg">
                              <button
                                className="px-3 py-2 hover:bg-gray-200 rounded-l-lg transition-colors"
                                onClick={() => updateQuantity(item.id, -1)}
                              >
                                -
                              </button>
                              <span className="px-4 py-2 font-medium">{item.quantity}</span>
                              <button
                                className="px-3 py-2 hover:bg-gray-200 rounded-r-lg transition-colors"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                +
                              </button>
                            </div>

                            <div className="text-right">
                              <div className="text-lg font-bold text-gray-800">
                                ${(Number(item.price) * item.quantity).toFixed(2)}
                              </div>
                              <div className="text-xs text-gray-500">subtotal</div>
                            </div>
                          </div>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-500 hover:text-red-700 text-sm font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {expandedItems[item.id] && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Ingredients:</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{item.ingredients}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Preparation:</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{item.preparation}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="mt-8 bg-gray-50 rounded-lg p-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Try 'SAVE20' or 'WELCOME10'"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={applyPromoCode}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <div className="text-right">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Discount:</span>
                      <span className="font-medium text-green-600">-${appliedDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total:</span>
                      <span className="text-2xl font-bold text-gray-800">
                        ${Math.max(0, totalPrice - appliedDiscount).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">
            <Link href="/products">
              <button className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium">
                Continue Shopping
              </button>
            </Link>
            <Link href="/Billing">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all transform hover:scale-105 font-medium">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedCart;