import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function HomeCharts() {
  const data = [
    { name: "Jan", sales: 10000 },
    { name: "Feb", sales: 30000 },
    { name: "Mar", sales: 5000 },
    { name: "Apr", sales: 3000 },
    { name: "May", sales: 100000 },
    { name: "Jun", sales: 50000 },
  ];

  const COLORS = [
    "#6366f1",
    "#22c55e",
    "#facc15",
    "#f97316",
    "#ec4899",
    "#0ea5e9",
  ];

  return (
    <div className="flex flex-wrap gap-6 px-6 py-[10px] bg-[#F8F7FC]">
      {/* Bar Chart */}
      <div className="w-full md:w-[48%] bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-xl p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Sales Bar Chart
        </h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: "#f9fafb", border: "none" }}
                labelStyle={{ color: "#6b7280" }}
              />
              <Legend />
              <Bar dataKey="sales" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="w-full md:w-[48%] bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-xl p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Sales Pie Chart
        </h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="sales"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default HomeCharts;
