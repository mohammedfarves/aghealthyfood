import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import {
  ShoppingBasket,
  Dumbbell,
  CalendarDays,
  Plus,
  Minus,
  ShoppingCart,
  X,
  Clock,
  Package,
  ArrowRight,
} from "lucide-react";
import { allProductsData } from "../../data/products";

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPack, setSelectedPack] = useState(null);
  const [selectedPricing, setSelectedPricing] = useState({}); // Track pricing option for each pack
  const [packQuantities, setPackQuantities] = useState({});
  const [showAllProducts, setShowAllProducts] = useState(false);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setSelectedPack(product.packs[0]);
    setPackQuantities({});
    // Initialize pricing selection to "single" for all packs
    const initialPricing = {};
    product.packs.forEach((_, index) => {
      initialPricing[index] = "single";
    });
    setSelectedPricing(initialPricing);
  };

  const handlePackSelect = (pack) => {
    setSelectedPack(pack);
  };

  const handlePricingSelect = (packIndex, pricingType, e) => {
    e.stopPropagation();
    setSelectedPricing((prev) => ({
      ...prev,
      [packIndex]: pricingType,
    }));
  };

  const handlePackQuantityChange = (packIndex, change) => {
    setPackQuantities((prev) => {
      const current = prev[packIndex] || 1;
      const newQty = Math.max(1, current + change);
      return { ...prev, [packIndex]: newQty };
    });
  };

  const handleAddToCart = (product, pack, packIndex, e) => {
    e.stopPropagation();
    const qty = packQuantities[packIndex] || 1;
    const pricingType = selectedPricing[packIndex] || "single";
    const existing = JSON.parse(sessionStorage.getItem("cartItems")) || [];

    let price = 0;
    let pricingLabel = "";
    
    switch (pricingType) {
      case "single":
        price = pack.singleOrder;
        pricingLabel = "Single Order";
        break;
      case "weekly":
        price = pack.weeklySubscription;
        pricingLabel = "Weekly Subscription";
        break;
      case "monthly":
        price = pack.monthlySubscription;
        pricingLabel = "Monthly Subscription";
        break;
      default:
        price = pack.singleOrder;
        pricingLabel = "Single Order";
    }

    const cartItem = {
      productName: product.productName,
      packName: pack.packName,
      weight: pack.weight,
      protein: pack.protein,
      price: price,
      pricingType: pricingLabel,
      quantity: qty,
      availableDays: product.availableDays,
      time: product.time,
      image: product.image,
    };

    existing.push(cartItem);
    sessionStorage.setItem("cartItems", JSON.stringify(existing));

    window.dispatchEvent(new Event("cartUpdated"));

    Swal.fire({
      title: "Added to Cart!",
      text: `${product.productName} - ${pack.packName} (${pricingLabel}) x${qty} has been added.`,
      icon: "success",
      confirmButtonColor: "#10b981",
      confirmButtonText: "OK",
    });
  };

  const getAvailableDaysText = (days) => {
    if (days.length === 6) return "Mon - Sat";
    if (days.length === 1) return days[0];
    return days.join(", ");
  };

  return (
    <section
      id="products"
      className="min-h-screen px-4 sm:px-6 md:px-16 py-12 md:py-16 text-gray-800 overflow-hidden relative bg-gradient-to-b from-white to-emerald-50/30"
    >
      <div className="text-start mb-8 md:mb-12">
        <span className="text-xl sm:text-2xl md:text-3xl dancing-script text-orange-600 font-semibold">
          Our Products
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-600 ubuntu mt-2">
          Wholesome. Organic. Fresh.
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-2 md:mt-3 max-w-2xl">
          Explore our curated range of healthy food products. Click on any product to see all pack options and subscription plans.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 mb-12">
        {(showAllProducts ? allProductsData : allProductsData.slice(0, 4)).map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => handleProductClick(product)}
            data-product-name={product.productName}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.productName}
                className="w-full h-48 sm:h-52 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] sm:text-xs px-3 py-1.5 rounded-full shadow-lg font-semibold">
                {product.packs.length} Pack Options
              </div>
            </div>

            <div className="p-4 md:p-5 flex flex-col space-y-3">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
                {product.productName}
              </h3>

              <div className="flex flex-wrap gap-2 text-xs text-gray-600 items-center">
                <div className="flex items-center gap-1">
                  <CalendarDays size={14} className="text-emerald-600" />
                  <span>{getAvailableDaysText(product.availableDays)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-emerald-600" />
                  <span className="text-[10px]">{product.time}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Starting from:</p>
                <p className="text-base md:text-lg font-bold text-emerald-600">
                  ₹{product.packs[0].singleOrder}
                </p>
                <p className="text-[10px] text-gray-500 mt-1">
                  Weekly: ₹{product.packs[0].weeklySubscription} | Monthly: ₹{product.packs[0].monthlySubscription}
                </p>
              </div>

              <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2.5 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 active:scale-95">
                <Package size={16} />
                <span>View Pack Options</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More Button */}
      {!showAllProducts && (
        <div className="text-center mb-12">
          <button
            onClick={() => setShowAllProducts(true)}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            <span>View All Products</span>
            <ArrowRight size={20} />
          </button>
        </div>
      )}

      {showAllProducts && (
        <div className="text-center mb-12">
          <button
            onClick={() => {
              setShowAllProducts(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-white text-emerald-600 border-2 border-emerald-600 px-8 py-4 rounded-2xl font-bold text-base md:text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            <span>Show Less</span>
          </button>
        </div>
      )}

      {/* Customized Diet Plan Section */}
      <div className="mt-16 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 md:p-10 border-2 border-emerald-100 shadow-xl">
        <div className="text-center mb-6">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-2">
            Customized Diet Plan
          </h3>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Need a personalized meal plan? Get a customized diet plan tailored to your health goals and preferences.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3">
            <span>Get Customized Diet Plan</span>
            <ArrowRight size={20} />
          </button>
          <p className="text-xs sm:text-sm text-gray-600">
            Contact us for personalized consultation
          </p>
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedProduct(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-4 left-4 right-4 bottom-4 sm:top-8 sm:left-8 sm:right-8 sm:bottom-8 md:top-16 md:left-1/2 md:right-auto md:bottom-auto md:-translate-x-1/2 md:w-[90%] md:max-w-4xl md:max-h-[90vh] bg-white rounded-3xl shadow-2xl z-50 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 md:p-6 flex items-center justify-between z-10">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900">
                  {selectedProduct.productName}
                </h2>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-4 md:p-8">
                {/* Product Image */}
                <div className="mb-6">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.productName}
                    className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>

                {/* Availability Info */}
                <div className="mb-6 flex flex-wrap gap-3 text-sm">
                  <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-xl">
                    <CalendarDays size={18} className="text-emerald-600" />
                    <span className="font-semibold text-gray-800">
                      {getAvailableDaysText(selectedProduct.availableDays)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-xl">
                    <Clock size={18} className="text-teal-600" />
                    <span className="font-semibold text-gray-800">
                      {selectedProduct.time}
                    </span>
                  </div>
                </div>

                {/* Pack Options */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Available Pack Options
                  </h3>
                  {selectedProduct.packs.map((pack, packIndex) => (
                    <motion.div
                      key={packIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: packIndex * 0.1 }}
                      className={`border-2 rounded-2xl p-4 md:p-6 transition-all cursor-pointer ${
                        selectedPack === pack
                          ? "border-emerald-500 bg-emerald-50 shadow-lg"
                          : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                      }`}
                      onClick={() => handlePackSelect(pack)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h4 className="text-lg md:text-xl font-bold text-gray-900">
                              {pack.packName}
                            </h4>
                            {selectedPack === pack && (
                              <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                                Selected
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                            <div className="flex items-center gap-2">
                              <Package size={16} className="text-emerald-600" />
                              <span className="text-sm text-gray-700">{pack.weight}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Dumbbell size={16} className="text-emerald-600" />
                              <span className="text-sm text-gray-700">{pack.protein} Protein</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-4 w-full sm:w-auto">
                          {/* Pricing Options - Now Selectable */}
                          <div className="grid grid-cols-3 gap-2">
                            {/* Single Order */}
                            <button
                              onClick={(e) => handlePricingSelect(packIndex, "single", e)}
                              className={`p-3 rounded-xl border-2 transition-all ${
                                selectedPricing[packIndex] === "single"
                                  ? "border-emerald-500 bg-emerald-50 shadow-md"
                                  : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                              }`}
                            >
                              <p className={`text-lg font-black mb-1 ${
                                selectedPricing[packIndex] === "single" ? "text-emerald-600" : "text-gray-700"
                              }`}>
                                ₹{pack.singleOrder}
                              </p>
                              <p className="text-[10px] text-gray-500">Single</p>
                              {selectedPricing[packIndex] === "single" && (
                                <div className="mt-1 w-full h-1 bg-emerald-500 rounded-full"></div>
                              )}
                            </button>
                            
                            {/* Weekly Subscription */}
                            <button
                              onClick={(e) => handlePricingSelect(packIndex, "weekly", e)}
                              className={`p-3 rounded-xl border-2 transition-all ${
                                selectedPricing[packIndex] === "weekly"
                                  ? "border-emerald-500 bg-emerald-50 shadow-md"
                                  : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                              }`}
                            >
                              <p className={`text-lg font-black mb-1 ${
                                selectedPricing[packIndex] === "weekly" ? "text-emerald-600" : "text-gray-700"
                              }`}>
                                ₹{pack.weeklySubscription}
                              </p>
                              <p className="text-[10px] text-gray-500">Weekly</p>
                              {selectedPricing[packIndex] === "weekly" && (
                                <div className="mt-1 w-full h-1 bg-emerald-500 rounded-full"></div>
                              )}
                            </button>
                            
                            {/* Monthly Subscription */}
                            <button
                              onClick={(e) => handlePricingSelect(packIndex, "monthly", e)}
                              className={`p-3 rounded-xl border-2 transition-all ${
                                selectedPricing[packIndex] === "monthly"
                                  ? "border-emerald-500 bg-emerald-50 shadow-md"
                                  : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/50"
                              }`}
                            >
                              <p className={`text-lg font-black mb-1 ${
                                selectedPricing[packIndex] === "monthly" ? "text-emerald-600" : "text-gray-700"
                              }`}>
                                ₹{pack.monthlySubscription}
                              </p>
                              <p className="text-[10px] text-gray-500">Monthly</p>
                              {selectedPricing[packIndex] === "monthly" && (
                                <div className="mt-1 w-full h-1 bg-emerald-500 rounded-full"></div>
                              )}
                            </button>
                          </div>

                          {/* Quantity and Add to Cart */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePackQuantityChange(packIndex, -1);
                                }}
                                className="p-1 hover:bg-gray-200 rounded transition"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="w-8 text-center font-semibold">
                                {packQuantities[packIndex] || 1}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePackQuantityChange(packIndex, 1);
                                }}
                                className="p-1 hover:bg-gray-200 rounded transition"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(selectedProduct, pack, packIndex, e);
                              }}
                              className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                            >
                              <ShoppingCart size={18} />
                              <span>Add to Cart</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Products;
