import { ArrowDownOutlined } from "@ant-design/icons";
import { Row, Col, Divider, Button, Form, Input, message, notification } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { getAccountAPI, loginUserAPI } from "../../services/api.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../components/context/auth.context";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer"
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

            localStorage.setItem("access_token", token);

            // 2. Gọi API fetchAccountAPI để lấy user info
            const userRes = await getAccountAPI(); // config axios với token
            const user = userRes?.data?.user || null;
            setUser(user);

            notification.success({
                message: "Login Successful",
                duration:3,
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
                description: error?.response?.data?.message || error.message
            });
        } finally {
            setLoading(false);
        }
    };
    return (
        <div>
            <Header />
            <Row justify={"center"} style={{ marginTop: "30px" }}>
                <Col xs={24} md={16} lg={8}>
                    <fieldset
                        style={{
                            padding: "15px",
                            margin: "5px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                        }}>
                        <legend>Đăng nhập</legend>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}>
                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[
                                    {
                                        required: true,
                                        message: "Email không được để trống!"
                                    },
                                    {
                                        type: "email",
                                        message: "Email không đúng định dạng!"
                                    }
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                label="Password"
                                name="password"
                                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                            >
                                <Input.Password onKeyDown={(event) => {
                                    if (event.key === 'Enter') form.submit()
                                }} />
                            </Form.Item>
                            <Form.Item>
                                <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                    <Button loading={loading} type="primary" onClick={() => form.submit()}>
                                        Đăng nhập
                                    </Button>

                                </div>
                            </Form.Item>
                        </Form>
                        <Divider />
                        <div style={{ textAlign: "center" }}>
                            Chưa có tài khoản? <Link to={"/register"}>Đăng ký ở đây</Link>
                        </div>
                    </fieldset>
                </Col>
            </Row>
            <Footer />
        </div>


    )
}
export default LoginPage;