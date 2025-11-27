import { Modal, Form, Input, Select, notification } from "antd";
import { useState, useEffect } from "react";
import { updateCategoryAPI } from "../../services/api.service";

const { Option } = Select;

const UpdateCategoryModal = ({ isModalUpdateOpen, setIsModalUpdateOpen, dataUpdate, setDataUpdate, loadCategories, allCategories }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dataUpdate) {
      form.setFieldsValue({
        name: dataUpdate.name,
        slug: dataUpdate.slug,
        description: dataUpdate.description,
        parentId: dataUpdate.parentId || null,
      });
    }
  }, [dataUpdate, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await updateCategoryAPI(dataUpdate.id, values.name, values.slug, values.description, values.parentId);
      notification.success({
        message: "Cập nhật danh mục",
        description: "Cập nhật thành công!",
      });
      setIsModalUpdateOpen(false);
      setDataUpdate(null);
      loadCategories();
    } catch (error) {
      notification.error({
        message: "Lỗi khi cập nhật danh mục",
        description: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsModalUpdateOpen(false);
    setDataUpdate(null);
  };

  return (
    <Modal
      title="Cập nhật danh mục"
      open={isModalUpdateOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Tên danh mục"
          name="name"
          rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
        >
          <Input placeholder="Nhập tên danh mục" />
        </Form.Item>

        <Form.Item
          label="Slug"
          name="slug"
          rules={[{ required: true, message: "Vui lòng nhập slug" }]}
        >
          <Input placeholder="Nhập slug (ví dụ: danh-muc-moi)" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <Input.TextArea placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item label="Danh mục cha" name="parentId">
          <Select placeholder="Chọn danh mục cha" allowClear>
            {allCategories
              .filter(cat => cat.id !== dataUpdate?.id) // tránh chọn chính nó
              .map((cat) => (
                <Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdateCategoryModal;
