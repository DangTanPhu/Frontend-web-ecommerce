// src/pages/admin/dashboard.jsx
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import "./css/dashboard.css";

const dataOrders = [
  { day: "Mon", orders: 40 },
  { day: "Tue", orders: 55 },
  { day: "Wed", orders: 70 },
  { day: "Thu", orders: 60 },
  { day: "Fri", orders: 85 },
  { day: "Sat", orders: 95 },
  { day: "Sun", orders: 120 },
];

const dataUsers = [
  { name: "Admin", value: 10 },
  { name: "Khách hàng", value: 190 },
];

const COLORS = ["#1677ff", "#52c41a"];

const DashboardPage = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Bảng điều khiển hệ thống</h1>

      {/* THỐNG KÊ */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <h4>Người dùng</h4>
          <p>200</p>
        </div>
        <div className="stat-card green">
          <h4>Đơn hàng</h4>
          <p>320</p>
        </div>
        <div className="stat-card orange">
          <h4>Doanh thu</h4>
          <p>₫120,000,000</p>
        </div>
        <div className="stat-card red">
          <h4>Sản phẩm</h4>
          <p>85</p>
        </div>
      </div>

      {/* BIỂU ĐỒ */}
      <div className="chart-grid">
        {/* BIỂU ĐỒ CỘT */}
        <div className="chart-box">
          <h3>Đơn hàng trong tuần</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dataOrders}>
              <XAxis dataKey="day" tick={{ fill: "#555" }} />
              <YAxis tick={{ fill: "#555" }} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}
              />
              <Bar dataKey="orders" fill="#1677ff" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* BIỂU ĐỒ TRÒN */}
        <div className="chart-box">
          <h3>Tỷ lệ người dùng</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataUsers}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {dataUsers.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
