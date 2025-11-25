// src/pages/admin/dashboard.jsx
import React from "react";

const DashboardPage = () => {
  return (
    <div>
      <h1>Thống kê Admin</h1>
      <p>Chào mừng bạn đến với trang quản trị!</p>

      {/* Ví dụ các card, biểu đồ, thống kê */}
      <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
        <div style={{ flex: 1, background: "#f0f2f5", padding: 16, borderRadius: 8 }}>
          <h3>Tổng người dùng</h3>
          <p>150</p>
        </div>
        <div style={{ flex: 1, background: "#f0f2f5", padding: 16, borderRadius: 8 }}>
          <h3>Tổng đơn hàng</h3>
          <p>320</p>
        </div>
        <div style={{ flex: 1, background: "#f0f2f5", padding: 16, borderRadius: 8 }}>
          <h3>Doanh thu</h3>
          <p>₫120,000,000</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
