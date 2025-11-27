/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { fetchAllNewsCategoriesAPI } from "../../services/api.service";
import NewsCategoryTable from "../../components/new-category/new.category.table";
import CreateNewsCategoryModal from "../../components/new-category/new.category.form";

const { Search } = Input;

const NewCategory = () => {
  const [dataNewsCategories, setDataNewsCategories] = useState([]);
  const [allNewsCategories, setAllNewsCategories] = useState([]); // Dùng cho dropdown parent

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
      const res = await  fetchAllNewsCategoriesAPI()
      setAllNewsCategories(res.data || []);
    } catch (error) {
      message.error(error?.response?.data?.message || "Error fetching categories");
    }
  };

  // Load danh mục
  const loadNewsCategories = async () => {
    try {
      const res = await fetchAllCategories();
      let data = res.data.data || [];

      if (searchText.trim() !== "") {
        data = data.filter((cat) =>
          cat.name.toLowerCase().includes(searchText.toLowerCase())
        );
      }

      setDataNewsCategories(data);
      setTotal(data.length);
      setAllNewsCategories(res.data || []); // cập nhật dropdown parent
    } catch (error) {
      message.error(error?.response?.data?.message || "Error fetching categories");
    }
  };

  useEffect(() => {
    loadNewsCategories();
  }, [current, pageSize, searchText]);

  return (
    <>
      <h2 style={{ marginBottom: 20 }}>Quản lý danh mục tin tức</h2>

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
        <CreateNewsCategoryModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          loadNewsCategories={loadNewsCategories}
          allNewsCategories={allNewsCategories}
        />
      </div>

      {/* ============== TABLE ============== */}
      <NewsCategoryTable
        dataNewsCategories={dataNewsCategories}
        loadNewsCategories={loadNewsCategories}
        current={current}
        pageSize={pageSize}
        total={total}
        setCurrent={setCurrent}
        setPageSize={setPageSize}
      />
    </>
  );
};

export default NewCategory;
