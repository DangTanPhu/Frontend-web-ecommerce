import { Modal, Descriptions } from "antd";

const ViewCategoryDetail = ({ isDetailOpen, setIsDetailOpen, dataDetail, allCategories }) => {
  if (!dataDetail) return null;

  const parentCategory = allCategories.find(cat => cat.id === dataDetail.parentId);

  return (
    <Modal
      title="Chi tiết danh mục"
      open={isDetailOpen}
      onCancel={() => setIsDetailOpen(false)}
      footer={null}
    >
      <Descriptions column={1} bordered>
        <Descriptions.Item label="ID">{dataDetail.id}</Descriptions.Item>
        <Descriptions.Item label="Tên danh mục">{dataDetail.name}</Descriptions.Item>
        <Descriptions.Item label="Slug">{dataDetail.slug}</Descriptions.Item>
        <Descriptions.Item label="Mô tả">{dataDetail.description || "-"}</Descriptions.Item>
        <Descriptions.Item label="Danh mục cha">{parentCategory ? parentCategory.name : "-"}</Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">{new Date(dataDetail.createdAt).toLocaleString("vi-VN")}</Descriptions.Item>
        <Descriptions.Item label="Ngày cập nhật">{new Date(dataDetail.updatedAt).toLocaleString("vi-VN")}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
};

export default ViewCategoryDetail;
