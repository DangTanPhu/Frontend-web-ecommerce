// src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import { Card, Form, Input, Button, Upload, message, Spin, Row, Col } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { getAccountAPI, updateProfileAPI } from "../../../services/api.service";

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploadFile, setUploadFile] = useState(null);
    const [uploadLoading, setUploadLoading] = useState(false);

    const [form] = Form.useForm();

    // Lấy thông tin user từ backend
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getAccountAPI();
                console.log("Full API response:", res); // log cả response axios
                console.log("res.data:", res.data);
                const u = res.data.user || res.data.data?.user;
                if (u) {
                    setUser(u);
                    form.setFieldsValue({
                        fullName: u.fullName || "",
                        address: u.address || "",
                        phone: u.phone || "",
                    });
                }
            } catch (err) {
                console.error(err);
                message.error("Không thể tải thông tin user");
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [form]);

    // Submit form update profile
    const handleFinish = async (values = {}) => {
        try {
            const payload = { ...values, avatar: uploadFile };
            const res = await updateProfileAPI(payload);

            const u = res.data;
            console.log("Check u:",u)
            if (u) {
                setUser(u);
                setUploadFile(null);

                form.setFieldsValue({
                    fullName: u.fullName || "",
                    address: u.address || "",
                    phone: u.phone || "",
                });

                message.success("Cập nhật thông tin thành công!");
            } else {
                message.error("Cập nhật thất bại! Không nhận được dữ liệu từ server");
            }
        } catch (err) {
            console.error(err);
            message.error("Cập nhật thất bại!");
        }
    };

    // Upload avatar: chỉ chọn file, không upload tự động
    const uploadProps = {
        beforeUpload: (file) => {
            setUploadFile(file);
            return false; // không tự động upload
        },
        maxCount: 1,
        showUploadList: false,
    };

    // Nút cập nhật avatar
    const handleUploadAvatar = async () => {
        if (!uploadFile) {
            message.warning("Vui lòng chọn ảnh trước khi cập nhật");
            return;
        }
        setUploadLoading(true);
        try {
            await handleFinish(form.getFieldsValue(true));
        } finally {
            setUploadLoading(false);
        }
    };

    if (loading) return <Spin tip="Đang tải..." style={{ marginTop: 50 }} />;

    return (
        <Card
            title="Thông tin cá nhân"
            style={{ maxWidth: 700, margin: "0 auto", borderRadius: 12 }}
        >
            {/* Avatar + Email */}
            <Row gutter={16} align="middle" style={{ marginBottom: 20 }}>
                <Col>
                    <div style={{ textAlign: "center" }}>
                        <img
                            src={
                                uploadFile
                                    ? URL.createObjectURL(uploadFile)
                                    : user?.avatar || "/default-avatar.png"
                            }
                            alt="avatar"
                            style={{
                                width: 100,
                                height: 100,
                                borderRadius: "50%",
                                objectFit: "cover",
                            }}
                        />
                        <div style={{ marginTop: 8, fontWeight: "bold" }}>
                            {user?.email || ""}
                        </div>
                    </div>
                </Col>
                <Col>
                    <Upload {...uploadProps}>
                        <Button
                            icon={<UploadOutlined />}
                            loading={uploadLoading}
                            onClick={handleUploadAvatar}
                        >
                            Cập nhật avatar
                        </Button>
                    </Upload>
                </Col>
            </Row>

            {/* Form thông tin */}
            <Form form={form} layout="vertical" onFinish={handleFinish}>
                <Form.Item
                    label="Họ và tên"
                    name="fullName"
                    rules={[{ required: true, message: "Vui lòng nhập họ và tên" }]}
                >
                    <Input placeholder="Nhập họ và tên" />
                </Form.Item>

                <Form.Item
                    label="Địa chỉ"
                    name="address"
                    rules={[{ required: true, message: "Vui lòng nhập địa chỉ" }]}
                >
                    <Input placeholder="Nhập địa chỉ" />
                </Form.Item>

                <Form.Item
                    label="Số điện thoại"
                    name="phone"
                    rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
                >
                    <Input placeholder="Nhập số điện thoại" />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
                        Cập nhật thông tin
                    </Button>
                </Form.Item>
            </Form>
        </Card>
    );
};

export default Profile;
