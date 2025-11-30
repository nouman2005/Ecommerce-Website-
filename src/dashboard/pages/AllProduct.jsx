import React from "react";
import img1 from "../../assets/WallWatches/wall-1.png";
import img2 from "../../assets/WallWatches/wall-2.png";
import img3 from "../../assets/WallWatches/wall-3.png";
import { MdDeleteForever, MdModeEdit } from "react-icons/md";

const products = [
  {
    id: "#7712309",
    name: "Modern Minimalist Clock",
    price: "$1,452.50",
    quantity: "1,638",
    sale: "20",
    stock: "Out of stock",
    image: img1,
  },
  {
    id: "#7712310",
    name: "Elegant Wooden Wall Clock",
    price: "$980.00",
    quantity: "1,200",
    sale: "50",
    stock: "In stock",
    image: img2,
  },
  {
    id: "#7712309",
    name: "Modern Minimalist Clock",
    price: "$1,452.50",
    quantity: "1,638",
    sale: "20",
    stock: "Out of stock",
    image: img1,
  },
  {
    id: "#7712310",
    name: "Elegant Wooden Wall Clock",
    price: "$980.00",
    quantity: "1,200",
    sale: "50",
    stock: "In stock",
    image: img2,
  },
  {
    id: "#7712311",
    name: "Classic Retro Wall Clock",
    price: "$760.25",
    quantity: "980",
    sale: "30",
    stock: "Out of stock",
    image: img3,
  },
  {
    id: "#7712309",
    name: "Modern Minimalist Clock",
    price: "$1,452.50",
    quantity: "1,638",
    sale: "20",
    stock: "Out of stock",
    image: img1,
  },
  {
    id: "#7712310",
    name: "Elegant Wooden Wall Clock",
    price: "$980.00",
    quantity: "1,200",
    sale: "50",
    stock: "In stock",
    image: img2,
  },
  {
    id: "#7712311",
    name: "Classic Retro Wall Clock",
    price: "$760.25",
    quantity: "980",
    sale: "30",
    stock: "Out of stock",
    image: img3,
  },
];

function AllProduct() {
  return (
    <div className="p-6 bg-gradient-to-br from-[#f8f9ff] to-[#e0e7ff] min-h-screen">
      <h1 className="text-3xl font-bold text-indigo-900 mb-8 tracking-wide">
        📦 All Products
      </h1>

      <div className="hidden md:grid grid-cols-8 gap-4 font-semibold text-gray-600 text-sm border-b pb-2 mb-4 uppercase tracking-wide">
        <span className="col-span-2">Product</span>
        <span>ID</span>
        <span>Price</span>
        <span>Qty</span>
        <span>Sale</span>
        <span>Stock</span>
        <span>Action</span>
      </div>

      {products.map((product, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-8 items-center gap-4 bg-white p-4 rounded-xl shadow hover:shadow-xl hover:bg-indigo-50 transition-all duration-300 mb-4"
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

          <span className="text-gray-700 text-sm">{product.quantity}</span>

          <span className="text-blue-600 font-medium text-sm">
            {product.sale}
          </span>

          <span
            className={`text-sm font-semibold ${
              product.stock === "In stock" ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.stock}
          </span>

          <div className="flex gap-3 text-xl">
            <button className="text-blue-500 hover:text-blue-700 transition-transform hover:scale-110">
              <MdModeEdit />
            </button>
            <button className="text-red-500 hover:text-red-700 transition-transform hover:scale-110">
              <MdDeleteForever />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AllProduct;
