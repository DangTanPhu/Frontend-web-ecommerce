/* eslint-disable react-hooks/exhaustive-deps */
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table, Input } from "antd";
import { useState, useEffect } from "react";
import {
  deleteNewsCategoryAPI,
  fetchAllNewsCategoriesAPI
} from "../../services/api.service";
import UpdateNewsCategoryModal from "./update.new.category";

const { Search } = Input;

const NewsCategoryTable = () => {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
  const [dataUpdate, setDataUpdate] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await fetchAllNewsCategoriesAPI();
      const categories = res.data || [];

      setData(categories);
      setFiltered(categories);
    } catch (error) {
      notification.error({
        message: "Lỗi khi tải danh mục tin tức",
        description: error.message,
      });
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Search
  useEffect(() => {
    if (!keyword.trim()) {
      setFiltered(data);
    } else {
      const search = data.filter(cat =>
        cat.name.toLowerCase().includes(keyword.toLowerCase())
      );
      setFiltered(search);
    }
  }, [keyword, data]);

  const handleDelete = async (id) => {
    try {
      const res = await deleteNewsCategoryAPI(id);

      if (res.data) {
        notification.success({
          message: "Xóa danh mục",
          description: "Xóa thành công!",
        });

        fetchCategories();
      }
    } catch (error) {
      notification.error({
        message: "Lỗi khi xóa danh mục",
        description: error.response?.data?.message || error.message,
      });
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      width: 80,
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
      width: 250,
    },
    {
      title: "Slug",
      dataIndex: "slug",
      width: 250,
    },
    {
      title: "Action",
      width: 120,
      render: (_, record) => (
        <div style={{ display: "flex", gap: 20 }}>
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
            onConfirm={() => handleDelete(record.id)}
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
        dataSource={filtered}
        rowKey="id"
        pagination={{
          showSizeChanger: true,
        }}
      />

      {/* Modal Update */}
      <UpdateNewsCategoryModal
        isModalUpdateOpen={isModalUpdateOpen}
        setIsModalUpdateOpen={setIsModalUpdateOpen}
        dataUpdate={dataUpdate}
        setDataUpdate={setDataUpdate}
        reload={fetchCategories}
      />
    </>
  );
};

export default NewsCategoryTable;
