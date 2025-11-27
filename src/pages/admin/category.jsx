/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { getAllCategoriesAPI } from "../../services/api.service";
import CategoryTable from "../../components/category/category.table";
import CreateCategoryModal from "../../components/category/category.form";

const { Search } = Input;

const Category = () => {
  const [dataCategories, setDataCategories] = useState([]);
  const [allCategories, setAllCategories] = useState([]); // Dùng cho dropdown parent

  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  const [keyword, setKeyword] = useState("");
  const [searchText, setSearchText] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  // ⏳ Debounce search (delay 400ms)
  useEffect(() => {
    const delay = setTimeout(() => {
      setSearchText(keyword);
      setCurrent(1);
    }, 400);

    return () => clearTimeout(delay);
  }, [keyword]);

  // Load tất cả danh mục (dùng dropdown parent)
  const fetchAllCategories = async () => {
    try {
      const res = await getAllCategoriesAPI();
      setAllCategories(res.data.data || []);
    } catch (error) {
      message.error(error?.response?.data?.message || "Error fetching categories");
    }
  };

  // Load danh mục
  const loadCategories = async () => {
    try {
      const res = await getAllCategoriesAPI();
      let data = res.data.data || [];

      if (searchText.trim() !== "") {
        data = data.filter((cat) =>
          cat.name.toLowerCase().includes(searchText.toLowerCase())
        );
      }

      setDataCategories(data);
      setTotal(data.length);
      setAllCategories(res.data.data || []); // cập nhật dropdown parent
    } catch (error) {
      message.error(error?.response?.data?.message || "Error fetching categories");
    }
  };

  useEffect(() => {
    loadCategories();
  }, [current, pageSize, searchText]);

  return (
    <>
      <h2 style={{ marginBottom: 20 }}>Quản lý danh mục</h2>

      {/* ============== Thanh điều khiển trên ============== */}
      <div
        style={{
          marginBottom: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 15,
        }}
      >
        {/* Ô tìm kiếm */}
        <Search
          placeholder="Tìm kiếm danh mục..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />

        {/* Nút mở modal tạo mới */}
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Thêm danh mục
        </Button>

        {/* ============== MODAL CREATE CATEGORY ============== */}
        <CreateCategoryModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          loadCategories={loadCategories}
          allCategories={allCategories}
        />
      </div>

      {/* ============== TABLE ============== */}
      <CategoryTable
        dataCategories={dataCategories}
        loadCategories={loadCategories}
        current={current}
        pageSize={pageSize}
        total={total}
        setCurrent={setCurrent}
        setPageSize={setPageSize}
      />
    </>
  );
};

export default Category;
