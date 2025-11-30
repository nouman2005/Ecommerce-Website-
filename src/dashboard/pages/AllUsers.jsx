import React, { useState } from "react";
import { FaUserCircle, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const usersData = [
  {
    name: "Nouman Ansari",
    phone: "123456789",
    email: "nouman@gmail.com",
  },
  {
    name: "Kristin Watson",
    phone: "123456789",
    email: "nouman@gmail.com",
  },
  {
    name: "Nouman Ansari",
    phone: "123456789",
    email: "nouman@gmail.com",
  },
  {
    name: "Nouman Ansari",
    phone: "123456789",
    email: "nouman@gmail.com",
  },
  {
    name: "Nouman Ansari",
    phone: "123456789",
    email: "nouman@gmail.com",
  },
];

function AllUsers() {
  return (
    <div className="p-6 bg-gradient-to-br from-[#f0f4ff] to-[#e6eaf5] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-indigo-800">👥 All Users</h1>
        <input
          type="text"
          placeholder="Search users..."
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-full md:w-[300px] border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200"
        />
      </div>

      <div className="hidden md:grid grid-cols-3 font-semibold text-gray-600 text-sm border-b pb-2 mb-4 uppercase tracking-wide">
        <div className="flex items-center gap-2">
          <FaUserCircle className="text-lg" />
          <span>Name</span>
        </div>
        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-lg" />
          <span>Phone</span>
        </div>
        <div className="flex items-center gap-2">
          <MdEmail className="text-lg" />
          <span>Email</span>
        </div>
      </div>

      {usersData.map((user, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg hover:bg-indigo-50 transition-all duration-300 mb-4"
        >
          <div className="flex items-center gap-3 text-indigo-800 font-medium">
            <FaUserCircle className="text-2xl text-indigo-500" />
            <span>{user.name}</span>
          </div>
          <div className="text-gray-700">{user.phone}</div>
          <div className="text-gray-500">{user.email}</div>
        </div>
      ))}

      {usersData.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No users found.</p>
      )}
    </div>
  );
}

export default AllUsers;
