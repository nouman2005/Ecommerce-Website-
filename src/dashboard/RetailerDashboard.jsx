import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "./Sidebar";
import Home from "./DashboardHome";
import DashboardHome from "./DashboardHome";
import AddProduct from "./pages/AddProduct";
import AllProduct from "./pages/AllProduct";
import AllOrders from "./pages/AllOrders";
import CompleteOrders from "./pages/CompleteOrders";
import PendingOrders from "./pages/PendingOrders";
import AllUsers from "./pages/AllUsers";

function RetailerDashboard() {
  const [showComponent, setShowComponent] = useState("");
  const componentMap = {
    AllProduct: <AllProduct />,
    AddProduct: <AddProduct />,
    Home: <DashboardHome />,
    AllOrders: <AllOrders />,
    CompleteOrders: <CompleteOrders />,
    PendingOrders: <PendingOrders />,
    AllUsers: <AllUsers />,
  };
  return (
    <>
      <div className="flex gap-[10px] w-[100%]">
        <div className="w-[15%]">
          <Sidebar setShowComponent={setShowComponent} />
        </div>
        <div className="w-[85%] ">
          {componentMap[showComponent] || componentMap["Home"]}
        </div>
      </div>
    </>
  );
}

export default RetailerDashboard;
// petpooja
// mybillbook
// marg
// tally
