import { Modal, Form, Input, Select, notification, Spin } from "antd";
import { useState, useEffect } from "react";
import { createCategoryAPI, getAllCategoriesAPI } from "../../services/api.service";

const { Option } = Select;

const CreateCategoryModal = ({ isModalOpen, setIsModalOpen, loadCategories }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  // Load danh mục khi modal mở
  const fetchCategories = async () => {
    try {
      setLoadingCategories(true);
      const res = await getAllCategoriesAPI();
      // Nếu API trả về object {data: [...]}
      const categoryArray = Array.isArray(res) ? res : res.data || [];
      setCategories(categoryArray);
    } catch (err) {
      notification.error({
        message: "Lỗi",
        description: "Không thể tải danh mục cha",
      });
    } finally {
      setLoadingCategories(false);
    }
  };

  useEffect(() => {
    if (isModalOpen) fetchCategories();
  }, [isModalOpen]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const parentId = values.parentId ? Number(values.parentId) : null;

      setLoading(true);
      await createCategoryAPI(values.name, values.slug, values.description, parentId);

      notification.success({
        message: "Tạo danh mục",
        description: "Tạo thành công!",
      });

      form.resetFields();
      setIsModalOpen(false);
      loadCategories(); // reload danh sách danh mục ngoài nếu cần
      fetchCategories(); // reload để Select cập nhật danh sách mới
    } catch (err) {
      notification.error({
        message: "Lỗi khi tạo danh mục",
        description: err.response?.data?.message || err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setIsModalOpen(false);
  };

  return (
    <Modal
      title="Tạo danh mục mới"
      open={isModalOpen}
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
          {loadingCategories ? (
            <Spin />
          ) : (
            <Select placeholder="Chọn danh mục cha" allowClear>
              <Option value={null}>Không có danh mục cha</Option>
              {categories.map((cat) => (
                <Option key={cat.id} value={cat.id}>
                  {cat.name}
                </Option>
              ))}
            </Select>
          )}
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateCategoryModal;
