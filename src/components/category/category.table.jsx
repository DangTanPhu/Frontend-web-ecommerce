/* eslint-disable react-hooks/set-state-in-effect */
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table, Input } from "antd";
import { useState, useEffect } from "react";
import {
  deleteCategoryAPI,
  getAllCategoriesAPI
} from "../../services/api.service";
import UpdateCategoryModal from "./update.category.model";
import ViewCategoryDetail from "./view.category.detail";

const { Search } = Input;

const CategoryTable = ({
  loadCategories,
  current,
  pageSize,
  total,
  setCurrent,
  setPageSize
}) => {
  const [dataCategories, setDataCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]);

  const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
  const [dataUpdate, setDataUpdate] = useState(null);

  const [dataDetail, setDataDetail] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [keyword, setKeyword] = useState("");

  // Load tất cả categories + dùng cho dropdown parent
  const fetchAllCategories = async () => {
    try {
      const res = await getAllCategoriesAPI();
      const categories = res.data || [];
      console.log(categories)
      setAllCategories(categories);
      setDataCategories(categories);
    } catch (error) {
      notification.error({
        message: "Lỗi khi tải danh mục",
        description: error.message,
      });
    }
  };

  useEffect(() => {
    fetchAllCategories();
  }, []);

  // Flatten categories để filter search
  const flattenCategories = (categories) => {
    let result = [];
    categories.forEach((cat) => {
      result.push(cat);
      if (cat.children && cat.children.length > 0) {
        result = result.concat(flattenCategories(cat.children));
      }
    });
    return result;
  };

  // Filter khi search
  useEffect(() => {
    if (keyword.trim() === "") {
      setDataCategories(allCategories);
    } else {
      const flattened = flattenCategories(allCategories);
      const filtered = flattened.filter(cat =>
        cat.name.toLowerCase().includes(keyword.toLowerCase())
      );
      setDataCategories(filtered);
    }
  }, [keyword, allCategories]);

  const handleDeleteCategory = async (id) => {
    try {
      const res = await deleteCategoryAPI(id);
      if (res.data) {
        notification.success({
          message: "Xóa danh mục",
          description: "Xóa thành công!",
        });
        await loadCategories();
        fetchAllCategories(); // reload lại để cập nhật parent
      } else {
        notification.error({
          message: "Xóa thất bại",
          description: res.message || "Không xác định!",
        });
      }
    } catch (error) {
      notification.error({
        message: "Lỗi khi xóa!",
        description: error.response?.data?.message || error.message,
      });
    }
  };

  const onChange = (pagination) => {
    if (pagination?.current && pagination.current !== current)
      setCurrent(pagination.current);
    if (pagination?.pageSize && pagination.pageSize !== pageSize)
      setPageSize(pagination.pageSize);
  };

  const columns = [
    {
      title: "STT",
      render: (_, record, index) =>
        index + 1 + (current - 1) * pageSize,
      width: 70,
    },
    {
      title: "ID",
      dataIndex: "id",
      render: (_, record) => (
        <a
          href="#"
          onClick={() => {
            setDataDetail(record);
            setIsDetailOpen(true);
          }}
        >
          {record.id}
        </a>
      ),
      width: 80,
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
    },
    {
      title: "Slug",
      dataIndex: "slug",
    },

    {
      title: "Parent",
      dataIndex: "parentId",
      render: (parentId) => {
        const parent = allCategories.find((c) => c.id === parentId);
        return parent ? parent.name : "-";
      },
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      render: (date) => date ? new Date(date).toLocaleString("vi-VN") : "",
    },
    {
      title: "Action",
      render: (_, record) => (
        <div style={{ display: "flex", gap: "20px" }}>
          <EditOutlined
            style={{ cursor: "pointer", color: "green" }}
            onClick={() => {
              setDataUpdate(record);
              setIsModalUpdateOpen(true);
            }}
          />
          <Popconfirm
            title="Xóa danh mục?"
            description="Bạn có chắc chắn muốn xóa?"
            onConfirm={() => handleDeleteCategory(record.id)}
            okText="Yes"
            cancelText="No"
            placement="left"
          >
            <DeleteOutlined
              style={{ cursor: "pointer", color: "red" }}
            />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <>
      

      <Table
        columns={columns}
        dataSource={dataCategories}
        rowKey="id"
        pagination={{
          current,
          pageSize,
          showSizeChanger: true,
          total,
          showTotal: (total, range) => `${range[0]}-${range[1]} trên ${total} rows`,
        }}
        onChange={onChange}
        expandable={{
          childrenColumnName: "children",
        }}
      />

      {/* Modal Update */}
      <UpdateCategoryModal
        isModalUpdateOpen={isModalUpdateOpen}
        setIsModalUpdateOpen={setIsModalUpdateOpen}
        dataUpdate={dataUpdate}
        setDataUpdate={setDataUpdate}
        loadCategories={loadCategories}
        allCategories={allCategories}
      />

      {/* Modal Detail */}
      <ViewCategoryDetail
        dataDetail={dataDetail}
        setDataDetail={setDataDetail}
        isDetailOpen={isDetailOpen}
        setIsDetailOpen={setIsDetailOpen}
        allCategories={allCategories}
      />
    </>
  );
};

export default CategoryTable;
