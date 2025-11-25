/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from "react";
import { Button, Input, message } from "antd";
import { fetchAllNewsAPI } from "../../services/api.service";
import NewsTable from "../../components/news/news.table";
import NewsForm from "../../components/news/news.form";

const { Search } = Input;

const News = () => {
    const [dataNews, setDataNews] = useState([]);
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

    // Load News
    const loadNews = async () => {
        try {
            const res = await fetchAllNewsAPI(current, pageSize);
            let data = res.data || [];
            if (searchText.trim() !== "") {
                data = data.filter((news) =>
                    news.title.toLowerCase().includes(searchText.toLowerCase())
                );
            }

            setDataNews(data);
            setTotal(data.length);
        } catch (error) {
            message.error(error?.response?.data?.message || "Error fetching news");
        }
    };

    useEffect(() => {
        loadNews();
    }, [current, pageSize, searchText]);

    return (
        <>
            <h2 style={{ marginBottom: 20 }}>Quản lý bài viết</h2>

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
                    placeholder="Tìm kiếm bài viết..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{ width: 300 }}
                    allowClear
                />

                {/* MODAL CREATE NEWS */}
                <NewsForm
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    loadNews={loadNews}
                />
            </div>

            {/* ============== TABLE ============== */}
            <NewsTable
                dataNews={dataNews}
                loadNews={loadNews}
                current={current}
                pageSize={pageSize}
                total={total}
                setCurrent={setCurrent}
                setPageSize={setPageSize}
            />
        </>
    );
};

export default News;
