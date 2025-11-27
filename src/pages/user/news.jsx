/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { Input, message } from "antd";
import { fetchAllNewsAPI } from "../../services/api.service";
import './news.css';

const { Search } = Input;

const News = () => {
    const [newsList, setNewsList] = useState([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [filteredNews, setFilteredNews] = useState([]);
    const [latestNews, setLatestNews] = useState([]);

    // Load tất cả tin tức
    useEffect(() => {
        const loadNews = async () => {
            try {
                const res = await fetchAllNewsAPI(1, 1000);
                const data = res.data || [];
                setNewsList(data);
                setFilteredNews(data);

                // Lấy 5 tin tức mới nhất
                const sortedByDate = [...data].sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                );
                setLatestNews(sortedByDate.slice(0, 5));
            } catch (error) {
                console.error("Error fetching news", error);
                message.error("Không thể tải tin tức");
            }
        };
        loadNews();
    }, []);

    // Lọc tin tức theo search
    useEffect(() => {
        const lowerKeyword = searchKeyword.toLowerCase();
        const filtered = newsList.filter(news =>
            news.title.toLowerCase().includes(lowerKeyword)
        );
        setFilteredNews(filtered);
    }, [searchKeyword, newsList]);

    return (
        <div className="news-page-container">
            <h2>Tất cả tin tức</h2>

            <div className="news-layout">
                {/* Bên trái */}
                <div className="news-left">
                    <div className="news-search">
                        <Search
                            placeholder="Tìm kiếm tin tức..."
                            allowClear
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                            style={{ width: "100%" }}
                        />
                    </div>

                    <div className="latest-news">
                        <h3>Mới ra mắt</h3>
                        {latestNews.map(news => (
                            <div key={news.id} className="news-card-small">
                                <img
                                    src={
                                        news.coverImage
                                            ? `${import.meta.env.VITE_BACKEND_URL}/images/news-images/${news.coverImage}`
                                            : "/default-news.png"
                                    }
                                    alt={news.title}
                                />
                                <p>{news.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Divider giữa hai cột */}
                <div className="news-divider"></div>

                {/* Bên phải */}
                <div className="news-right">
                    {filteredNews.length > 0 ? (
                        filteredNews.map(news => (
                            <div key={news.id} className="news-card-large">
                                <div className="news-card-img">
                                    <img
                                        src={
                                            news.coverImage
                                                ? `${import.meta.env.VITE_BACKEND_URL}/images/news-images/${news.coverImage}`
                                                : "/default-news.png"
                                        }
                                        alt={news.title}
                                    />
                                </div>
                                <div className="news-card-content">
                                    <h3>{news.title}</h3>
                                    <p>{news.summary || news.content?.slice(0, 120) + "..."}</p>
                                    <span className="news-date">
                                        {new Date(news.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Không có tin tức nào.</p>
                    )}
                </div>
            </div>

        </div>
    );
};

export default News;
