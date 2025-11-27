import React from "react";
import {
    UserOutlined,
    ShoppingCartOutlined,
    HistoryOutlined,
    LockOutlined,
    HeartOutlined,
    SettingOutlined,
    LogoutOutlined,
} from "@ant-design/icons";
import { Breadcrumb, Layout, Menu, theme } from "antd";
import { useNavigate, useLocation, Routes, Route, Outlet } from "react-router-dom";

// import các component con
import Profile from "./profile";
// import Orders from "../components/Orders";
// import History from "../components/History";
// import ChangePassword from "../components/ChangePassword";
// import Wishlist from "../components/Wishlist";
// import Settings from "../components/Settings";

const { Header, Content, Footer, Sider } = Layout;

const sidebarItems = [
    { key: "1", icon: <UserOutlined />, label: "Thông tin cá nhân", path: "/profile" },
    { key: "2", icon: <ShoppingCartOutlined />, label: "Đơn hàng", path: "/orders" },
    { key: "3", icon: <HistoryOutlined />, label: "Lịch sử mua hàng", path: "/history" },
    { key: "4", icon: <LockOutlined />, label: "Đổi mật khẩu", path: "/change-password" },
    { key: "5", icon: <HeartOutlined />, label: "Yêu thích", path: "/wishlist" },
    { key: "6", icon: <SettingOutlined />, label: "Cài đặt", path: "/settings" },
    { key: "7", icon: <LogoutOutlined />, label: "Đăng xuất", path: "/logout" },
];

const UserDashboard = () => {
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const navigate = useNavigate();
    const location = useLocation();

    const selectedKey = sidebarItems.find(item => location.pathname === item.path)?.key || "1";

    const handleMenuClick = (e) => {
        const clickedItem = sidebarItems.find(item => item.key === e.key);
        if (!clickedItem) return;

        if (clickedItem.key === "7") {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
        } else {
            navigate(clickedItem.path);
        }
    };

    return (
        <Layout style={{ minHeight: "100vh", background: "white" }}>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "0 48px",
                    marginLeft: "50px",
                    marginRight: "50px",
                    boxSizing: "border-box",
                }}
            >
                <Breadcrumb
                    style={{ margin: "16px 0", width: "100%", maxWidth: 1400 }}
                    items={[{ title: "Home" }, { title: "Tài khoản" }]}
                />

                <Layout
                    style={{
                        width: "100%",
                        maxWidth: 1400,
                        padding: "24px 0",
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                        border: "1px solid gray"
                    }}
                >
                    <Sider
                        style={{ background: colorBgContainer }}
                        width={220}
                        breakpoint="lg"
                        collapsedWidth="0"
                    >
                        <Menu
                            mode="inline"
                            selectedKeys={[selectedKey]}
                            style={{ height: "100%" }}
                            items={sidebarItems}
                            onClick={handleMenuClick}
                        />
                    </Sider>

                    <Content style={{ padding: "0 24px", minHeight: 280 }}>
                        <Outlet />
                    </Content>
                </Layout>
            </div>
        </Layout>
    );
};

export default UserDashboard;
