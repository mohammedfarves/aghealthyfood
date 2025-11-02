import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  User,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  Loader,
} from "lucide-react";
import { allProductsData } from "../../data/products";

const dummyOrders = [
  {
    id: 1,
    products: [
      { price: 50, quantity: 2, productName: "Chicken Salad", packName: "Meal Pack" },
      { price: 50, quantity: 1, productName: "Egg Salad", packName: "Normal Pack" },
    ],
    totalPrice: 150,
    status: "processing",
    deliveryAddress: "Veeri Kulam Street, Velippalayam, Nagapattinam",
    createdAt: "2025-11-01T10:52:27.496Z",
    Customer: {
      name: "Raj Rathinam",
      phone: "9944911273",
      email: "raj@example.com",
    },
  },
  {
    id: 2,
    products: [
      { price: 50, quantity: 3, productName: "Moong Sprouts Salad", packName: "Meal Pack" },
      { price: 40, quantity: 1, productName: "Chana Sprouts Salad", packName: "Normal Pack" },
    ],
    totalPrice: 190,
    status: "delivered",
    deliveryAddress: "Main Road, Thiruvarur",
    createdAt: "2025-11-02T08:30:00.000Z",
    Customer: {
      name: "Deepak Kumar",
      phone: "9876543210",
      email: "deepak@example.com",
    },
  },
];

// Helper function to get product image by name
const getProductImage = (productName) => {
  const product = allProductsData.find(p => 
    p.productName.toLowerCase() === productName.toLowerCase()
  );
  return product ? product.image : "/assets/21.png"; // default image
};

const Orders = () => {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [orders, setOrders] = useState(dummyOrders);

  const toggleOrder = (id) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "processing":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "delivered":
        return "bg-green-100 text-green-700 border-green-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "processing":
        return <Loader size={18} className="animate-spin" />;
      case "delivered":
        return <CheckCircle size={18} />;
      case "cancelled":
        return <XCircle size={18} />;
      default:
        return <Package size={18} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">Orders</h1>
        <p className="text-gray-500">View all customer orders with full details.</p>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => {
          const orderDate = new Date(order.createdAt);
          const date = orderDate.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
          const time = orderDate.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`border border-gray-100 rounded-xl overflow-hidden shadow-md transition-all duration-300 ${
                expandedOrder === order.id
                  ? "bg-gradient-to-b from-green-50 to-white"
                  : "bg-white"
              }`}
            >
              {/* Order Header */}
              <div
                onClick={() => toggleOrder(order.id)}
                className={`flex items-center justify-between p-4 cursor-pointer transition ${
                  expandedOrder === order.id ? "bg-green-100" : "hover:bg-green-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package className="text-[#6dce00]" size={22} />
                  <div>
                    <h2 className="font-semibold text-gray-800">Order #{order.id}</h2>
                    <p className="text-sm text-gray-500">
                      {date} • {time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Status Badge */}
                  <span className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm flex items-center gap-2 ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  {expandedOrder === order.id ? (
                    <ChevronUp className="text-gray-500" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-500" size={20} />
                  )}
                </div>
              </div>

              {/* Expanded Details */}
              {expandedOrder === order.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="p-4 border-t border-gray-100 space-y-4"
                >
                  {/* Customer Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-lg p-4 border border-gray-300">
                    <div className="flex items-start gap-3">
                      <User className="text-[#6dce00] mt-1" size={22} />
                      <div>
                        <p className="font-semibold text-gray-800 text-base">
                          {order.Customer.name}
                        </p>

                        {/* Contact Info */}
                        <div className="flex flex-col mt-1 text-sm text-[#b94d06]">
                          <a
                            href={`tel:${order.Customer.phone}`}
                            className="flex items-center gap-1 hover:underline"
                          >
                            <Phone size={14} /> {order.Customer.phone}
                          </a>

                          {order.Customer.email && (
                            <a
                              href={`mailto:${order.Customer.email}`}
                              className="flex items-center gap-1 hover:underline"
                            >
                              <Mail size={14} /> {order.Customer.email}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3 sm:mt-0 text-sm text-gray-600">
                      <Clock className="text-[#6dce00]" size={18} />
                      <span>
                        Ordered on <strong>{date}</strong> at <strong>{time}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="flex items-start gap-2 bg-white p-4 rounded-lg border border-gray-300">
                    <MapPin className="text-[#6dce00] mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-gray-800">Delivery Address</h3>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          order.deliveryAddress
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#b94d06] hover:underline"
                      >
                        {order.deliveryAddress}
                      </a>
                    </div>
                  </div>

                  {/* Products List with Images */}
                  <div className="bg-white rounded-lg border border-gray-300">
                    <div className="flex items-center gap-2 p-4 border-b border-gray-300 bg-green-100">
                      <ShoppingBag className="text-green-700" size={18} />
                      <h3 className="font-semibold text-green-700">Ordered Products</h3>
                    </div>
                    <div className="divide-y">
                      {order.products.map((p, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-4 px-4 py-4 text-sm text-gray-700"
                        >
                          {/* Product Image */}
                          <div className="flex-shrink-0">
                            <img
                              src={getProductImage(p.productName)}
                              alt={p.productName}
                              className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border-2 border-gray-200 shadow-md"
                            />
                          </div>
                          
                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-base text-gray-800 mb-1">
                              {p.productName}
                            </p>
                            <p className="text-xs text-gray-500 mb-2">
                              {p.packName}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Quantity: <strong>{p.quantity}</strong>
                              </span>
                              <span className="text-base font-semibold text-green-700">
                                ₹{p.price * p.quantity}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-end">
                    <div className="text-right">
                      <p className="text-gray-600">Total Price</p>
                      <p className="text-xl font-semibold text-[#6dce00]">
                        ₹{order.totalPrice}
                      </p>
                    </div>
                  </div>

                  {/* Status Update Buttons */}
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border-2 border-emerald-200">
                    <h3 className="font-bold text-gray-800 mb-3 text-lg">Update Order Status</h3>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => updateOrderStatus(order.id, "processing")}
                        disabled={order.status === "processing"}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                          order.status === "processing"
                            ? "bg-yellow-500 text-white shadow-lg cursor-not-allowed"
                            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 hover:scale-105 active:scale-95"
                        }`}
                      >
                        <Loader size={18} className={order.status === "processing" ? "animate-spin" : ""} />
                        Processing
                      </button>
                      <button
                        onClick={() => updateOrderStatus(order.id, "delivered")}
                        disabled={order.status === "delivered"}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                          order.status === "delivered"
                            ? "bg-green-500 text-white shadow-lg cursor-not-allowed"
                            : "bg-green-100 text-green-700 hover:bg-green-200 hover:scale-105 active:scale-95"
                        }`}
                      >
                        <CheckCircle size={18} />
                        Delivered
                      </button>
                      <button
                        onClick={() => updateOrderStatus(order.id, "cancelled")}
                        disabled={order.status === "cancelled"}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                          order.status === "cancelled"
                            ? "bg-red-500 text-white shadow-lg cursor-not-allowed"
                            : "bg-red-100 text-red-700 hover:bg-red-200 hover:scale-105 active:scale-95"
                        }`}
                      >
                        <XCircle size={18} />
                        Cancelled
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
