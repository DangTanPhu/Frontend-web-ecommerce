import { ArrowDownOutlined } from "@ant-design/icons";
import { Row, Col, Divider, Button, Form, Input, message, notification } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { getAccountAPI, loginUserAPI } from "../../services/api.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../components/context/auth.context";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer"
import "./login.css"
const LoginPage = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const { setUser } = useContext(AuthContext);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            // 1. Login lấy token
            const res = await loginUserAPI(values.email, values.password);
            const token = res?.data?.access_token;
            if (!token) throw new Error("No access token returned");

            // 🔥 Lưu token với KEY ĐÚNG
            localStorage.setItem("access_token", token);

            // 2. Gọi API lấy user info
            const userRes = await getAccountAPI();
            const user = userRes?.data?.user || null;

            // 🔥 Set user vào Context
            setUser(user);

            // 🔥 LƯU user vào localStorage để F5 không mất
            localStorage.setItem("user", JSON.stringify(user));

            notification.success({
                message: "Login Successful",
                duration: 3,
                description: `Xin chào ${user.username}`,
            });

            // 3. Điều hướng theo role
            if (user?.role?.name === "ADMIN") {
                navigate("/admin/dashboard");
            } else {
                navigate("/");
            }

        } catch (error) {
            notification.error({
                title: "Login Error",
                description: error?.response?.data?.message || error.message,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Header />

            <div className="login-box">
                <h2 className="login-title">Đăng nhập</h2>
                <p className="login-subtitle">Chào mừng bạn trở lại 👋</p>

                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Email không được để trống!" },
                            { type: "email", message: "Email không đúng định dạng!" },
                        ]}
                    >
                        <Input size="large" placeholder="example@gmail.com" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
                    >
                        <Input.Password
                            size="large"
                            placeholder="Nhập mật khẩu"
                            onKeyDown={(e) => e.key === "Enter" && form.submit()}
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        loading={loading}
                        htmlType="submit"
                        className="login-btn"
                        style={{
                            background: "blue",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            margin: "0 auto"
                        }}
                    >
                        Đăng nhập
                    </Button>
                </Form>

                <Divider />

                <div className="login-footer">
                    Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
                </div>
            </div>


            <Footer />
        </div>
    );
};


export default LoginPage;