import React from "react";
import img1 from "../assets/WallWatches/wall-1.png";
import img2 from "../assets/WallWatches/wall-2.png";
import img3 from "../assets/WallWatches/wall-3.png";

function HomeOrders() {
  const recentOrders = [
    {
      id: "#12348",
      customer: "John Doe",
      total: "₹3,986",
      status: "Delivered",
      date: "2024-04-03",
    },
    {
      id: "#12349",
      customer: "Jane Smith",
      total: "₹2,480",
      status: "Shipped",
      date: "2024-04-02",
    },
    {
      id: "#12350",
      customer: "Arjun Kumar",
      total: "₹5,499",
      status: "Processing",
      date: "2024-04-01",
    },
    {
      id: "#12349",
      customer: "Jane Smith",
      total: "₹2,480",
      status: "Shipped",
      date: "2024-04-02",
    },
    {
      id: "#12350",
      customer: "Arjun Kumar",
      total: "₹5,499",
      status: "Processing",
      date: "2024-04-01",
    },
  ];

  const topProducts = [
    {
      img: img1,
      name: "Wireless Earbuds",
      sales: "452 sales",
      price: "₹1,200",
    },
    {
      img: img2,
      name: "Bluetooth Speaker",
      sales: "390 sales",
      price: "₹1,800",
    },
    {
      img: img3,
      name: "Smart Watch",
      sales: "320 sales",
      price: "₹2,499",
    },
  ];

  return (
    <div className="p-6 bg-[#F8F7FC] flex flex-col md:flex-row justify-between gap-8">
      <div className="w-full md:w-1/2 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          🧾 Recent Orders
        </h2>
        <div className="grid grid-cols-5 text-sm font-semibold text-gray-500 border-b pb-2 mb-3">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Total</span>
          <span>Status</span>
          <span>Date</span>
        </div>
        {recentOrders.map((order, idx) => (
          <div
            key={idx}
            className="grid grid-cols-5 text-sm text-gray-700 items-center py-2 hover:bg-gray-100 rounded-md transition"
          >
            <span>{order.id}</span>
            <span>{order.customer}</span>
            <span>{order.total}</span>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium w-fit ${
                order.status === "Delivered"
                  ? "bg-green-100 text-green-700"
                  : order.status === "Shipped"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.status}
            </span>
            <span>{order.date}</span>
          </div>
        ))}
      </div>

      <div className="w-full md:w-1/2 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          🛍️ Top Selling Products
        </h2>
        <div className="grid grid-cols-4 text-sm font-semibold text-gray-500 border-b pb-2 mb-3">
          <span>Image</span>
          <span>Name</span>
          <span>Selling</span>
          <span>Price</span>
        </div>
        {topProducts.map((product, idx) => (
          <div
            key={idx}
            className="grid grid-cols-4 items-center gap-3 py-3 hover:bg-gray-100 rounded-md transition"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-12 h-12 object-cover rounded-full"
            />
            <span className="text-sm text-gray-800">{product.name}</span>
            <span className="text-sm text-gray-600">{product.sales}</span>
            <span className="text-sm font-semibold text-green-700">
              {product.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeOrders;
