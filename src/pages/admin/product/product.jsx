/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Input, message } from "antd";
import { fetchAllProductsAPI } from "../../../services/api.service";
import ProductTable from "../../../components/product/product.table";
import ProductForm from "../../../components/product/product.form";

const { Search } = Input;

const Product = () => {
    const [dataProducts, setDataProducts] = useState([]);
    const [current, setCurrent] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [total, setTotal] = useState(0);

    const [keyword, setKeyword] = useState("");
    const [searchText, setSearchText] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);

    // ⏳ Debounce search 400ms
    useEffect(() => {
        const delay = setTimeout(() => {
            setSearchText(keyword);
            setCurrent(1);
        }, 400);

        return () => clearTimeout(delay);
    }, [keyword]);

    // Load Products
    const loadProducts = async () => {
        try {
            const res = await fetchAllProductsAPI(current, pageSize);
            let data = res.data || [];

            // Filter search theo name
            if (searchText.trim() !== "") {
                data = data.filter((item) =>
                    item.name.toLowerCase().includes(searchText.toLowerCase())
                );
            }

            setDataProducts(data);
            setTotal(data.length);
        } catch (error) {
            message.error(error?.response?.data?.message || "Error fetching products");
        }
    };

    useEffect(() => {
        loadProducts();
    }, [current, pageSize, searchText]);

    return (
        <>
            <h2 style={{ marginBottom: 20 }}>Quản lý sản phẩm</h2>

            {/* ============== TOP CONTROL BAR ============== */}
            <div
                style={{
                    marginBottom: 20,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 15,
                }}
            >
                {/* SEARCH */}
                <Search
                    placeholder="Tìm kiếm sản phẩm..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{ width: 300 }}
                    allowClear
                />

                {/* MODAL CREATE PRODUCT */}
                <ProductForm
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    loadProducts={loadProducts}
                />
            </div>

            {/* ============== PRODUCT TABLE ============== */}
            <ProductTable
                dataProducts={dataProducts}
                loadProducts={loadProducts}
                current={current}
                pageSize={pageSize}
                total={total}
                setCurrent={setCurrent}
                setPageSize={setPageSize}
            />
        </>
    );
};

export default Product;
