/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { fetchAllBrandAPI } from "../../services/api.service";
import BrandTable from "../../components/brand/brand.table";
import BrandForm from "../../components/brand/brand.form";

const { Search } = Input;

const Brand = () => {
    const [dataBrands, setDataBrands] = useState([]);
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

    // Load Brands
    const loadBrands = async () => {
        try {
            const res = await fetchAllBrandAPI(current, pageSize);
            let data = res.data || [];
            if (searchText.trim() !== "") {
                data = data.filter((brand) =>
                    brand.name.toLowerCase().includes(searchText.toLowerCase())
                );
            }

            setDataBrands(data);
            setTotal(data.length);
        } catch (error) {
            message.error(error?.response?.data?.message || "Error fetching brands");
        }
    };

    useEffect(() => {
        loadBrands();
    }, [current, pageSize, searchText]);

    return (
        <>
            <h2 style={{ marginBottom: 20 }}>Quản lý thương hiệu</h2>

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
                    placeholder="Tìm kiếm thương hiệu..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{ width: 300 }}
                    allowClear
                />

                {/* ============== MODAL CREATE BRAND ============== */}
                <BrandForm
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    loadBrands={loadBrands}
                />
            </div>

            {/* ============== TABLE ============== */}
            <BrandTable
                dataBrands={dataBrands}
                loadBrands={loadBrands}
                current={current}
                pageSize={pageSize}
                total={total}
                setCurrent={setCurrent}
                setPageSize={setPageSize}
            />


        </>
    );
};

export default Brand;
