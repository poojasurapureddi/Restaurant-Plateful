"use client";
import React, { useState, createContext, useContext } from "react";
import { motion } from "framer-motion";
import { dishes } from "../components/Data";
import Link from 'next/link';

type CartItem = {
  id: number;
  name: string;
  price: number | string;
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

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (dish: any) => void;
  updateQuantity: (id: number, amount: number) => void;
  removeItem: (id: number) => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
};

 const CartContext = createContext<CartContextType | undefined>(undefined);

 const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (dish: any) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === dish.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
         const numericPrice = typeof dish.price === 'string' 
          ? parseFloat(dish.price.replace(/[$,]/g, '')) 
          : Number(dish.price);
        
        return [...prev, { 
          ...dish, 
          price: numericPrice, 
          quantity: 1 
        }];
      }
    });
  };

  const updateQuantity = (id: number, amount: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      let itemPrice: number;
      if (typeof item.price === 'string') {
        itemPrice = parseFloat(item.price.replace(/[$,]/g, ''));
      } else if (typeof item.price === 'number') {
        itemPrice = item.price;
      } else {
        itemPrice = 0;
      }
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  const getItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      removeItem,
      getTotalPrice,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

 const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

  const Dishes = ({ setCurrentView }: { setCurrentView: (view: string) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [flippedCards, setFlippedCards] = useState<{ [key: number]: boolean }>({});
  const [addedToCart, setAddedToCart] = useState<{ [key: number]: boolean }>({});
  const { addToCart } = useCart();

  const flipCardStyle = {
    backgroundColor: "transparent",
    width: "100%",
    height: "400px",
    perspective: "1000px",
    cursor: "pointer",
  };

  const flipInnerStyle = {
    position: "relative" as const,
    width: "100%",
    height: "100%",
    textAlign: "center" as const,
    transition: "transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)",
    transformStyle: "preserve-3d" as const,
  };

  const flipInnerFlippedStyle = {
    ...flipInnerStyle,
    transform: "rotateY(180deg)",
  };

  const flipSideStyle = {
    position: "absolute" as const,
    width: "100%",
    height: "100%",
    backfaceVisibility: "hidden" as const,
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  };

  const flipFrontStyle = {
    ...flipSideStyle,
    backgroundColor: "#fff",
  };

  const flipBackStyle = {
    ...flipSideStyle,
    backgroundColor: "#fff",
    transform: "rotateY(180deg)",
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setFlippedCards({});
  };

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (dish: any) => {
    addToCart(dish);
    setAddedToCart((prev) => ({ ...prev, [dish.id]: true }));
    setFlippedCards((prev) => ({ ...prev, [dish.id]: false }));
  };

  const formatPrice = (price: any) => {
    if (typeof price === 'string') {
      return price;
    }
    return `$${Number(price).toFixed(2)}`;
  };

  const filteredDishes = selectedCategory
    ? dishes.filter((dish) => dish.category === selectedCategory)
    : dishes;

  return (
    <section id="menu" className="py-12 bg-gray-100">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Dishes</h2>
        <div className="flex justify-center gap-2 flex-wrap mb-8">
          {["", "Seafood", "Pizza", "Salad", "Pasta", "Burger", "Vegetarian"].map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded transition-colors duration-200 ${selectedCategory === cat
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
                }`}
            >
              {cat === "" ? "All" : cat}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {filteredDishes.map((dish) => (
          <motion.div
            key={dish.id}
            style={flipCardStyle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}>
            <div style={flippedCards[dish.id] ? flipInnerFlippedStyle : flipInnerStyle}>
              <div style={flipFrontStyle}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                  <div className="relative">
                    <img className="w-full h-48 object-cover" src={dish.image} alt={dish.name} />
                    <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-700">
                      {dish.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{dish.name}</h3>
                    <p className="text-gray-600 mb-3 text-sm leading-relaxed">{dish.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-blue-600">{formatPrice(dish.price)}</span>
                      <div className="flex items-center">
                        <span className="text-yellow-400 mr-1">★</span>
                        <span className="text-sm text-gray-600">
                          {dish.rating || "4.5"} ({dish.reviews || "23"} reviews)
                        </span>
                      </div>
                    </div>
                    {addedToCart[dish.id] ? (
                      <div className="flex gap-2">
                        <button
                          className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium text-sm"
                          onClick={() => setCurrentView('cart')}>
                          Go to Cart
                        </button>
                        <button
                          className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium text-sm"
                          onClick={() => handleAddToCart(dish)}>
                          Order Again
                        </button>
                      </div>
                    ) : (
                      <button
                        className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
                        onClick={() => toggleFlip(dish.id)}>
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div style={flipBackStyle}>
                <div className="bg-white rounded-lg shadow-lg h-full flex flex-col overflow-hidden">
                  <div className="p-4 flex-1 overflow-y-auto">
                    <h3 className="text-lg font-bold mb-3 text-gray-800">About {dish.name}</h3>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1 text-sm">Ingredients:</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {dish.ingredients ||
                            "Fresh seasonal ingredients, premium spices, locally sourced produce"}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1 text-sm">Preparation:</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {dish.preparation ||
                            "Carefully prepared by our experienced chefs using traditional methods"}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1 text-sm">Reviews:</h4>
                        <div className="space-y-1">
                          <div className="bg-gray-50 p-2 rounded text-xs">
                            <div className="flex items-center mb-1">
                              <span className="text-yellow-400 mr-1 text-xs">★★★★★</span>
                              <span className="font-medium text-xs">Sarah M.</span>
                            </div>
                            <p className="text-gray-600 text-xs">"Absolutely delicious! Fresh ingredients."</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 border-t bg-gray-50">
                    <div className="flex gap-2">
                      <button
                        className="flex-1 bg-gray-500 text-white px-3 py-2 rounded-lg hover:bg-gray-600 transition-colors duration-200 text-sm"
                        onClick={() => toggleFlip(dish.id)}
                      >
                        Back
                      </button>

                      <button
                        className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200 font-medium text-sm"
                        onClick={() => handleAddToCart(dish)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const EnhancedCart = ({ setCurrentView }: { setCurrentView: (view: string) => void }) => {
  const { cartItems, updateQuantity, removeItem, getTotalPrice } = useCart();
  const [promoCode, setPromoCode] = useState<string>("");
  const [expandedItems, setExpandedItems] = useState<{ [key: number]: boolean }>({});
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

  const formatPrice = (price: any) => {
    const numericPrice = typeof price === 'string' 
      ? parseFloat(price.replace(/[$,]/g, '')) 
      : Number(price);
    return isNaN(numericPrice) ? 0 : numericPrice;
  };

  const totalPrice = getTotalPrice();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious items from the menu to get started!</p>
          <button
            onClick={() => setCurrentView('dishes')}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium">
            Browse Menu
          </button>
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
                              ${formatPrice(item.price).toFixed(2)}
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
                                ${(formatPrice(item.price) * item.quantity).toFixed(2)}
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
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {item.ingredients || "Fresh seasonal ingredients, premium spices, locally sourced produce"}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-700 mb-2">Preparation:</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {item.preparation || "Carefully prepared by our experienced chefs using traditional methods"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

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

          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">
            <button 
              onClick={() => setCurrentView('dishes')}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium">
              Continue Shopping
            </button>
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

const App = () => {
  const [currentView, setCurrentView] = useState('dishes');
  const { getItemCount } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">Plateful</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('dishes')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentView === 'dishes' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Menu
              </button>
              <button
                onClick={() => setCurrentView('cart')}
                className={`px-4 py-2 rounded-lg transition-colors relative ${
                  currentView === 'cart' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cart
                {getItemCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                    {getItemCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
      {currentView === 'dishes' ? <Dishes setCurrentView={setCurrentView} /> : <EnhancedCart setCurrentView={setCurrentView} />}
    </div>
  );
};

const IntegratedCartSystem = () => {
  return (
    <CartProvider>
      <App />
    </CartProvider>
  );
};

export default IntegratedCartSystem;