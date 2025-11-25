// src/components/admin/AdminHeader.jsx
import React, { useContext } from "react";
import { Button, Layout, message, theme, Dropdown, Avatar } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from "@ant-design/icons";
import { logoutAPI } from "../../services/api.service";
import { AuthContext } from "../context/auth.context";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;

const AdminHeader = ({ collapsed, setCollapsed }) => {
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    const handleLogout = async () => {
        try {
            const res = await logoutAPI();
            if (res?.data) {
                localStorage.removeItem("access_token");
                localStorage.removeItem("user");
                setUser(null);
                message.success("Logout successful");
                navigate("/"); // redirect admin login
            }
        } catch (error) {
            message.error("Logout failed");
        }
    };

    const userMenuItems = [
        { label: <span onClick={handleLogout}>Logout</span>, key: 'logout' }
    ];

    return (
        <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{ fontSize: 16, width: 64, height: 64 }}
            />
            <Dropdown
                menu={{ items: userMenuItems }}
                placement="bottomRight"
                arrow
            >
                <div className="user-dropdown" style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', paddingRight: 16 }}>
                    <Avatar icon={<UserOutlined />} />
                    <span className="username" style={{ marginLeft: 8 }}>
                        {user?.username || "Admin"}
                    </span>
                </div>
            </Dropdown>
        </Header>
    );
};

export default AdminHeader;
