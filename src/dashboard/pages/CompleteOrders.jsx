import React, { useState } from "react";
import img1 from "../../assets/WallWatches/wall-1.png";
import img2 from "../../assets/WallWatches/wall-2.png";
import img3 from "../../assets/WallWatches/wall-3.png";
import { MdDeleteForever } from "react-icons/md";

const orders = [
  {
    id: "#7712309",
    name: "Modern Minimalist Clock",
    price: "$1,452.50",
    quantity: "1,638",
    Payment: "UPI",
    status: "Success",
    image: img1,
  },
  {
    id: "#7712310",
    name: "Elegant Wooden Wall Clock",
    price: "$980.00",
    quantity: "1,200",
    Payment: "COD",
    status: "Pending",
    image: img2,
  },
  {
    id: "#7712311",
    name: "Classic Retro Wall Clock",
    price: "$760.25",
    quantity: "980",
    Payment: "UPI",
    status: "Success",
    image: img3,
  },
  {
    id: "#7712310",
    name: "Elegant Wooden Wall Clock",
    price: "$980.00",
    quantity: "1,200",
    Payment: "UPI",
    status: "Success",
    image: img2,
  },
  {
    id: "#7712311",
    name: "Classic Retro Wall Clock",
    price: "$760.25",
    quantity: "980",
    Payment: "COD",
    status: "Pending",
    image: img3,
  },
];

function CompleteOrders() {
  const [search, setSearch] = useState("");

  // ✅ Filter only completed (successful) orders
  const completedOrders = orders.filter(
    (order) => order.status.toLowerCase() === "success"
  );

  return (
    <div className="p-6 bg-gradient-to-br from-[#f8f9ff] to-[#e0e7ff] min-h-screen">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-indigo-900 tracking-wide">
          ✅ Completed Orders
        </h1>
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-full md:w-[300px] border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200"
        />
      </div>

      <div className="hidden md:grid grid-cols-7 gap-4 font-semibold text-gray-600 text-sm border-b pb-2 mb-4 uppercase tracking-wide">
        <span className="col-span-2">Product</span>
        <span>ID</span>
        <span>Price</span>
        <span>Payment</span>
        <span>Status</span>
        <span>Action</span>
      </div>

      {completedOrders.map((product, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-7 items-center gap-4 bg-white p-4 rounded-xl shadow hover:shadow-xl hover:bg-indigo-50 transition-all duration-300 mb-4"
        >
          <div className="flex items-center gap-4 col-span-2">
            <img
              src={product.image}
              alt={product.name}
              className="w-12 h-12 object-cover rounded-full ring-2 ring-indigo-300"
            />
            <p className="text-gray-800 text-sm font-medium truncate max-w-[140px]">
              {product.name}
            </p>
          </div>

          <span className="text-gray-700 text-sm">{product.id}</span>

          <span className="text-green-600 font-semibold text-sm">
            {product.price}
          </span>

          <span
            className={`text-sm font-medium ${
              product.Payment === "UPI" ? "text-indigo-600" : "text-orange-500"
            }`}
          >
            {product.Payment}
          </span>

          <span className="text-sm font-semibold text-green-600">
            {product.status}
          </span>

          <button className="text-red-500 hover:text-red-700 text-xl transition-transform hover:scale-110">
            <MdDeleteForever />
          </button>
        </div>
      ))}

      {completedOrders.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No completed orders found.
        </p>
      )}
    </div>
  );
}

export default CompleteOrders;
