import { Modal, Form, Input, notification } from "antd";
import { useState, useEffect } from "react";
import { updateNewsCategoryAPI } from "../../services/api.service";

const UpdateNewsCategoryModal = ({
  isModalUpdateOpen,
  setIsModalUpdateOpen,
  dataUpdate,
  setDataUpdate,
  reload
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // Set value khi mở modal
  useEffect(() => {
    if (dataUpdate && isModalUpdateOpen) {
      form.setFieldsValue({
        name: dataUpdate.name,
        slug: dataUpdate.slug,
      });
    } else {
      form.resetFields();
    }
  }, [dataUpdate, isModalUpdateOpen, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await updateNewsCategoryAPI(dataUpdate.id, values.name, values.slug);

      notification.success({
        message: "Cập nhật danh mục tin tức",
        description: "Cập nhật danh mục thành công!",
      });

      form.resetFields();
      setIsModalUpdateOpen(false);
      setDataUpdate(null);
      reload();
    } catch (error) {
      notification.error({
        message: "Lỗi khi cập nhật danh mục tin tức",
        description: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setIsModalUpdateOpen(false);
    setDataUpdate(null);
  };

  return (
    <Modal
      title={<span style={{ fontSize: 18, fontWeight: 600 }}>✏️ Cập nhật danh mục tin tức</span>}
      open={isModalUpdateOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      okText="Cập nhật"
      cancelText="Hủy"
      width={500}
      style={{ top: 80 }}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 10 }}
      >
        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Tên danh mục</span>}
          name="name"
          rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
        >
          <Input placeholder="Nhập tên danh mục tin tức" size="large" />
        </Form.Item>

        <Form.Item
          label={<span style={{ fontWeight: 500 }}>Slug</span>}
          name="slug"
          rules={[{ required: true, message: "Vui lòng nhập slug" }]}
        >
          <Input placeholder="ví dụ: tin-tuc, cong-nghe" size="large" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdateNewsCategoryModal;
