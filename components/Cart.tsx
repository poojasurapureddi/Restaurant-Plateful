"use client";
import React, { useState } from "react";

const initialCartItems = [
  {
    id: 1,
    name: "Grilled Salmon with Herbs",
    price: 87.55,
    quantity: 2,
    category: "Seafood",
    description: "Fresh Atlantic salmon grilled to perfection with aromatic herbs and lemon",
    ingredients: "Fresh salmon, mixed herbs, lemon, olive oil, garlic, black pepper",
    preparation: "Grilled over open flame with herb marinade for 12-15 minutes",
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=300&h=200&fit=crop",
    details: "Serves 1 · Prep time: 20 min · Gluten-free",
  },
  {
    id: 2,
    name: "Truffle Mushroom Risotto",
    price: 1048.0,
    quantity: 1,
    category: "Vegetarian",
    description: "Creamy arborio rice with wild mushrooms and black truffle shavings",
    ingredients: "Arborio rice, mixed wild mushrooms, black truffle, parmesan, white wine, vegetable stock",
    preparation: "Slowly cooked risotto with gradual stock addition, finished with truffle shavings",
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
    details: "Serves 1 · Prep time: 35 min · Vegetarian · Premium",
  },
  {
    id: 3,
    name: "Classic Margherita Pizza",
    price: 20.55,
    quantity: 1,
    category: "Pizza",
    description: "Traditional wood-fired pizza with fresh mozzarella, basil, and tomato sauce",
    ingredients: "Pizza dough, San Marzano tomatoes, fresh mozzarella, basil, olive oil",
    preparation: "Wood-fired oven at 900°F for 90 seconds, topped with fresh ingredients",
    rating: 4.6,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
    details: "12 inch · Prep time: 15 min · Wood-fired",
  },
];

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
  description: string;
  ingredients: string;
  preparation: string;
  rating: number;
  reviews: number;
  image: string;
  details: string;
};

type ExpandedItems = {
  [key: number]: boolean;
};

const EnhancedCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [promoCode, setPromoCode] = useState<string>("");
  const [expandedItems, setExpandedItems] = useState<ExpandedItems>({});
  const discount = 20;

  const updateQuantity = (id: number, amount: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleItemDetails = (id: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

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
                              ${item.price.toFixed(2)}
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
                                ${(item.price * item.quantity).toFixed(2)}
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
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors">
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
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Discount:</span>
                    <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total:</span>
                      <span className="text-2xl font-bold text-gray-800">
                        ${(totalPrice - discount).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">
            <button className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium">
              Continue Shopping
            </button>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all transform hover:scale-105 font-medium">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedCart;