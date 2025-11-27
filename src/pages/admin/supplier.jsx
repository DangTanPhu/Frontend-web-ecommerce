/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { fetchAllSuppliersAPI } from "../../services/api.service";
import SupplierTable from "../../components/supplier/supplier.table";
import SupplierForm from "../../components/supplier/supplier.form";

const { Search } = Input;

const Supplier = () => {
    const [dataSuppliers, setDataSuppliers] = useState([]);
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

    // Load Suppliers
    const loadSuppliers = async () => {
        try {
            const res = await fetchAllSuppliersAPI();
            let data = res.data || [];
            if (searchText.trim() !== "") {
                data = data.filter((supplier) =>
                    supplier.name.toLowerCase().includes(searchText.toLowerCase())
                );
            }

            setDataSuppliers(data);
            setTotal(data.length);
        } catch (error) {
            message.error(error?.response?.data?.message || "Error fetching suppliers");
        }
    };

    useEffect(() => {
        loadSuppliers();
    }, [current, pageSize, searchText]);

    return (
        <>
            <h2 style={{ marginBottom: 20 }}>Quản lý nhà cung cấp</h2>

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
                    placeholder="Tìm kiếm nhà cung cấp..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{ width: 300 }}
                    allowClear
                />

                {/* ============== MODAL CREATE SUPPLIER ============== */}
                <SupplierForm
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    loadSuppliers={loadSuppliers}
                />
            </div>

            {/* ============== TABLE ============== */}
            <SupplierTable
                dataSuppliers={dataSuppliers}
                loadSuppliers={loadSuppliers}
                current={current}
                pageSize={pageSize}
                total={total}
                setCurrent={setCurrent}
                setPageSize={setPageSize}
            />
        </>
    );
};

export default Supplier;
