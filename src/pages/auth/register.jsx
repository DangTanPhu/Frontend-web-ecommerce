import { Button, Form, Input, notification, Row, Col, Divider } from "antd";
import { registerUserAPI } from "../../services/api.service";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/layout/header"
import Footer from "../../components/layout/footer"
import "./register.css"
const RegisterPage = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const res = await registerUserAPI(
                values.fullName,
                values.email,
                values.password,
                values.confirmPassword
            );

            // // Backend trả về lỗi
            if (!res.data || !res.data.data) {
                notification.error({
                    title: "Register Failed",
                    description: res.data?.message || "Unknown error",
                });
                return;
            }

            // Đăng ký thành công
            notification.success({
                title: "Register Success",
                description: res.data.message || "Hãy đăng nhập ngay!",
            });

            navigate("/login"); // 👉 Chuyển sang login ngay
        } catch (error) {
            notification.error({
                title: "Register Error",
                description: error?.response?.data?.message || error.message
            });
        }
    };

    return (
        <div className="register-page">
            <Header />

            <div className="register-wrapper">
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    className="register-card"
                >
                    <h2 className="register-title">Tạo tài khoản</h2>
                    <p className="register-subtitle">Tham gia cùng chúng tôi ngay hôm nay 🚀</p>

                    <Form.Item
                        label="Họ và tên"
                        name="fullName"
                        rules={[{ required: true, message: "Vui lòng nhập họ tên!" }]}
                    >
                        <Input placeholder="Nguyễn Văn A" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Vui lòng nhập email!" },
                            { type: "email", message: "Email không hợp lệ!" },
                        ]}
                    >
                        <Input placeholder="example@gmail.com" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
                    >
                        <Input.Password placeholder="********" />
                    </Form.Item>

                    <Form.Item
                        label="Xác nhận mật khẩu"
                        name="confirmPassword"
                        dependencies={["password"]}
                        rules={[
                            { required: true, message: "Vui lòng nhập lại mật khẩu!" },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue("password") === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error("Mật khẩu không khớp!"));
                                },
                            }),
                        ]}
                    >
                        <Input.Password placeholder="********" />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        className="register-btn"
                    >
                        Đăng ký
                    </Button>

                    <div className="register-footer">
                        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
                    </div>
                </Form>
            </div>

            <Footer />
        </div>
    );

};

export default RegisterPage;
