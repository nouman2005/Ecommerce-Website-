import React from "react";
import { RxDashboard } from "react-icons/rx";
import { AiOutlineHome } from "react-icons/ai";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { LuShoppingCart } from "react-icons/lu";
import { FaUserFriends } from "react-icons/fa";
import { BsDot } from "react-icons/bs";
import { Link } from "react-router-dom";

function Sidebar({ setShowComponent }) {
  return (
    <div className=" h-screen bg-gradient-to-b from-indigo-700 to-indigo-900 text-white px-6 py-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-12">
        <RxDashboard className="text-3xl text-white drop-shadow-md" />
        <h1 className="text-xl font-extrabold uppercase tracking-wide drop-shadow">
          Retailer
        </h1>
      </div>

      <div className="space-y-7 text-sm font-medium">
        <div
          onClick={() => {
            console.log("hello");
            setShowComponent("Home");
          }}
          className="group cursor-pointer hover:bg-indigo-600 rounded-md px-3 py-2 transition-all duration-300"
        >
          <div className="flex items-center gap-3 text-[16px]">
            <AiOutlineHome className="text-lg" />
            <span>Home</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 text-[16px] mb-2 font-semibold text-indigo-200">
            <MdOutlineProductionQuantityLimits className="text-lg" />
            <span>Products</span>
          </div>
          <div className="ml-6 space-y-2">
            <SidebarItem
              onClick={() => {
                console.log("hello");
                setShowComponent("AllProduct");
              }}
              label="All Product"
            />

            <SidebarItem
              onClick={() => {
                console.log("hello");
                setShowComponent("AddProduct");
              }}
              label="Add Product"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 text-[16px] mb-2 font-semibold text-indigo-200">
            <LuShoppingCart className="text-lg" />
            <span>Orders</span>
          </div>
          <div className="ml-6 space-y-2">
            <SidebarItem
              onClick={() => {
                setShowComponent("AllOrders");
              }}
              label="All Orders"
            />

            <SidebarItem
              onClick={() => {
                setShowComponent("CompleteOrders");
              }}
              label="Complete Orders"
            />
            <SidebarItem
              onClick={() => {
                setShowComponent("PendingOrders");
              }}
              label="Pending Orders"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 text-[16px] mb-2 font-semibold text-indigo-200">
            <FaUserFriends className="text-lg" />
            <span>Customers</span>
          </div>
          <div className="ml-6 space-y-2">
            <SidebarItem
              onClick={() => {
                setShowComponent("AllUsers");
              }}
              label="All Users"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const SidebarItem = ({ label, onClick }) => (
  <div
    onClick={onClick}
    className="flex items-center gap-2 text-indigo-300 hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer"
  >
    <BsDot className="text-2xl" />
    <span>{label}</span>
  </div>
);

export default Sidebar;
