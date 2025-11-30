import { FaBagShopping } from "react-icons/fa6";
import { PiCurrencyDollarBold } from "react-icons/pi";
import { FaUserAlt } from "react-icons/fa";
import { MdProductionQuantityLimits } from "react-icons/md";
function Homecards() {
  const stats = [
    {
      icon: <FaBagShopping className="text-3xl text-indigo-600" />,
      title: "Total Orders",
      value: "123,4",
      bg: "bg-indigo-100",
    },
    {
      icon: <PiCurrencyDollarBold className="text-3xl text-green-600" />,
      title: "Total Sales",
      value: "6,542",
      bg: "bg-green-100",
    },
    {
      icon: <FaUserAlt className="text-3xl text-blue-600" />,
      title: "Total Customers",
      value: "1,067",
      bg: "bg-blue-100",
    },
    {
      icon: <MdProductionQuantityLimits className="text-3xl text-orange-500" />,
      title: "Total Products",
      value: "100",
      bg: "bg-orange-100",
    },
  ];

  return (
    <div className="bg-[#F8F7FC] py-10 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 p-5 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${stat.bg}`}
          >
            <div className="p-3 bg-white rounded-full shadow">{stat.icon}</div>
            <div>
              <h1 className="text-[18px] font-medium text-gray-700 leading-6">
                {stat.title}
              </h1>
              <span className="text-2xl font-bold text-gray-900">
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Homecards;
