import { Modal, Form, Input, notification } from "antd";
import { useState, useEffect } from "react";
import { createNewsCategoryAPI } from "../../services/api.service";

const CreateNewsCategoryModal = ({ isModalOpen, setIsModalOpen, loadCategories }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isModalOpen) form.resetFields();
  }, [isModalOpen, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await createNewsCategoryAPI(values.name, values.slug);

      notification.success({
        message: "Tạo danh mục tin tức",
        description: "Tạo thành công!",
      });

      setIsModalOpen(false);
      loadCategories();
    } catch (error) {
      notification.error({
        message: "Lỗi khi tạo danh mục tin tức",
        description: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <Modal
      title={<span style={{ fontSize: 18, fontWeight: 600 }}>➕ Tạo danh mục tin tức mới</span>}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      okText="Tạo"
      cancelText="Hủy"
      width={500}
      centered
    >
      <Form form={form} layout="vertical" style={{ marginTop: 10 }}>
        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Tên danh mục</span>}
          name="name"
          rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
        >
          <Input
            placeholder="Nhập tên danh mục tin tức"
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Slug</span>}
          name="slug"
          rules={[{ required: true, message: "Vui lòng nhập slug" }]}
        >
          <Input
            placeholder="ví dụ: tin-tuc, cong-nghe"
            size="large"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateNewsCategoryModal;
