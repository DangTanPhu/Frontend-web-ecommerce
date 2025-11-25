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
        { key: "product-variants", label: "Product Variants" },
        { key: "product-variant-values", label: "Variant Values" },
        { key: "product-variant-images", label: "Product Variant Images" },
        { key: "product-images", label: "Product Images" },
        { key: "product-categories", label: "Product - Category mapping" },
        { key: "product-promotions", label: "Product - Promotions mapping" },
        { key: "supplier-products", label: "Supplier Products (cost/leadtime)" },
        { key: "inventory-records", label: "Inventory Records" },
      ],
    },

    {
      key: "orders",
      icon: <ShoppingCartOutlined />,
      label: "Đơn hàng",
      children: [
        { key: "orders-list", label: "Danh sách Orders" },
        { key: "order-details", label: "Order Details" },
        { key: "payment-records", label: "Payment / References" },
      ],
    },

    {
      key: "catalog",
      icon: <TagsOutlined />,
      label: "Thể loại / Thương hiệu",
      children: [
        { key: "categories", label: "Categories" },
        { key: "brands", label: "Brands" },
      ],
    },

    {
      key: "suppliers",
      icon: <BankOutlined />,
      label: "Nhà cung cấp",
      children: [
        { key: "suppliers-list", label: "Suppliers" },
        { key: "supplier-products-manage", label: "Supplier - Products" },
      ],
    },

    {
      key: "news",
      icon: <FileTextOutlined />,
      label: "Tin tức / Blog",
      children: [
        { key: "news-list", label: "Danh sách bài viết" },
        { key: "news-categories", label: "News Categories" },
      ],
    },

    {
      key: "reviews",
      icon: <ProfileOutlined />,
      label: "Reviews / Bình luận",
      children: [
        { key: "reviews-list", label: "Reviews" },
        { key: "comments", label: "Quản lý bình luận" },
      ],
    },

    { key: "users", icon: <UserOutlined />, label: "Danh sách người dùng" },

    {
      key: "promotion",
      icon: <FundOutlined />,
      label: "Khuyến mãi",
      children: [
        { key: "promotions", label: "Promotions" },
        { key: "product-promotion", label: "ProductPromotion" },
      ],
    },

    {
      key: "system",
      icon: <SettingOutlined />,
      label: "Hệ thống",
      children: [
        { key: "system-settings", label: "System Settings" },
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
