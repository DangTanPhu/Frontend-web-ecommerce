/* eslint-disable no-undef */
import { Layout } from "antd";
import { Navigate, Outlet } from "react-router-dom";
import AdminSidebar from "./components/layoutAdmin/AdminSidebar";
import AdminHeader from "./components/layoutAdmin/AdminHeader";
import { useContext, useState } from "react";
import { AuthContext } from "./components/context/auth.context";

const { Sider, Content } = Layout;

const AppAdmin = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [selectedKey, setSelectedKey] = useState("dashboard");
    const { user } = useContext(AuthContext);

    // ❌ Không phải admin → đá ra home
    if (!user || user.role?.name !== "ADMIN") {
        return <Navigate to="/" replace />;
    }
    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider collapsible collapsed={collapsed}>
                <AdminSidebar collapsed={collapsed}
                    selectedKey={selectedKey}
                    setSelectedKey={setSelectedKey} />
            </Sider>
            <Layout>
                <AdminHeader collapsed={collapsed} setCollapsed={setCollapsed} />
                <Content style={{ margin: 24, padding: 24, minHeight: 280 }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default AppAdmin;
