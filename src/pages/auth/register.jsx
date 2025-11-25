import { Button, Form, Input, notification, Row, Col, Divider } from "antd";
import { registerUserAPI } from "../../services/api.service";
import { Link, useNavigate } from "react-router-dom";
import Header from "../../components/layout/header"
import Footer from "../../components/layout/footer"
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
        <div>
            <Header />
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                style={{ margin: "15px" }}
            >
                <h3 style={{ textAlign: "center" }}>Tạo tài khoản</h3>

                <Row justify="center">
                    <Col xs={24} md={8}>
                        <Form.Item
                            label="Full Name"
                            name="fullName"
                            rules={[{ required: true, message: "Vui lòng nhập fullName của bạn!" }]}
                        >
                            <Input />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="center">
                    <Col xs={24} md={8}>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{ required: true, message: "Vui lòng nhập email của bạn!" }]}
                        >
                            <Input />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="center">
                    <Col xs={24} md={8}>
                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: "Vui lòng nhập password của bạn!" }]}
                        >
                            <Input.Password />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="center">
                    <Col xs={24} md={8}>
                        <Form.Item
                            label="Confirm Password"
                            name="confirmPassword"
                            dependencies={["password"]}
                            rules={[
                                { required: true, message: "Vui lòng xác nhận password!" },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue("password") === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error("Password không giống nhau!"));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password />
                        </Form.Item>
                    </Col>
                </Row>

                <Row justify="center" style={{ marginTop: 10 }}>
                    <Button type="primary" onClick={() => form.submit()}>
                        Đăng ký
                    </Button>
                </Row>

                <Divider />

                <Row justify="center">
                    <div>
                        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
                    </div>
                </Row>
            </Form>
            <Footer />
        </div>
    );
};

export default RegisterPage;
