// src/components/layoutAdmin/AdminSidebar.jsx
import React, { useEffect } from "react";
import { Menu } from "antd";
import {
  UserOutlined,
  ProductOutlined,
  DashboardOutlined,
  TagsOutlined,
  BankOutlined,
  FileTextOutlined,
  SettingOutlined,
  ShoppingCartOutlined,
  ProfileOutlined,
  FundOutlined,
  BellOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

const AdminSidebar = ({ collapsed, selectedKey, setSelectedKey }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Đồng bộ selectedKey khi location thay đổi
  useEffect(() => {
    const path = location.pathname.replace("/admin/", "");
    const key = path.split("/")[0] || "dashboard"; // lấy phần đầu tiên của path
    setSelectedKey(key);
  }, [location.pathname, setSelectedKey]);

  const menuItems = [
    { key: "dashboard", icon: <DashboardOutlined />, label: "Thống kê" },

    {
      key: "products",
      icon: <ProductOutlined />,
      label: "Sản phẩm",
      children: [
        { key: "products-list", label: "Danh sách sản phẩm" },
        { key: "product-variants", label: "Biến thể sản phẩm" },
        { key: "product-variant-values", label: "Giá trị biến thể" },
        { key: "product-variant-images", label: "Biến thể hình ảnh sản phẩm" },
        { key: "product-images", label: "Hình ảnh sản phẩm" },
        { key: "product-categories", label: "Thể loại sản phẩm mapping" },
        { key: "product-promotions", label: "Khuyến mãi sản phẩm mapping" },
        { key: "supplier-products", label: "Nhà cung cấp sản phẩm (cost/leadtime)" },
        { key: "inventory-records", label: "Tồn kho" },
      ],
    },

    {
      key: "orders",
      icon: <ShoppingCartOutlined />,
      label: "Đơn hàng",
      children: [
        { key: "orders-list", label: "Danh sách Orders" },
        { key: "order-details", label: "Chi tiết Orders" },
        { key: "payment-records", label: "Payment / References" },
      ],
    },

    {
      key: "catalog",
      icon: <TagsOutlined />,
      label: "Thể loại / Thương hiệu",
      children: [
        { key: "categories", label: "Danh mục thể loại" },
        { key: "brands", label: "Thương hiệu" },
      ],
    },

    {
      key: "suppliers",
      icon: <BankOutlined />,
      label: "Nhà cung cấp",
      children: [
        { key: "suppliers-list", label: "Nhà cung cấp" },
        { key: "supplier-products-manage", label: "Supplier - Products" },
      ],
    },

    {
      key: "news",
      icon: <FileTextOutlined />,
      label: "Tin tức / Blog",
      children: [
        { key: "news-list", label: "Danh sách bài viết" },
        { key: "news-categories", label: "Tin tức thể loại" },
      ],
    },

    {
      key: "reviews",
      icon: <ProfileOutlined />,
      label: "Đánh giá / Bình luận",
      children: [
        { key: "reviews-list", label: "Đánh giá" },
        { key: "comments", label: "Quản lý bình luận" },
      ],
    },

    { key: "users", icon: <UserOutlined />, label: "Danh sách người dùng" },

    {
      key: "promotion",
      icon: <FundOutlined />,
      label: "Khuyến mãi",
      children: [
        { key: "promotions", label: "Khuyến mãi" },
        { key: "product-promotion", label: "Sản phẩm khuyến mãi" },
      ],
    },

    {
      key: "system",
      icon: <SettingOutlined />,
      label: "Hệ thống",
      children: [
        { key: "system-settings", label: "Hệ thống" },
        { key: "logs", label: "Logs / Diagnostic" },
      ],
    },

    { key: "reports", icon: <BellOutlined />, label: "Báo cáo" },
  ];

  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[selectedKey]}
      defaultOpenKeys={collapsed ? [] : [selectedKey]} // mở submenu tương ứng
      onClick={({ key }) => navigate(`/admin/${key}`)}
      items={menuItems}
    />
  );
};

export default AdminSidebar;
