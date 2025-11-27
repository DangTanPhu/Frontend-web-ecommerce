// src/pages/Home.jsx
import React, { useContext, useEffect, useState } from "react";
import { Layout, message } from "antd";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../components/context/auth.context";
import Banner from "../../components/layout/banner/banner";
import BrandList from "./brandlist";
import { fetchAllNewsAPI } from "../../services/api.service";
import './home.css';
import { FaCheckCircle, FaHeadset, FaLock, FaShippingFast } from "react-icons/fa";

const { Content } = Layout;

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [newsList, setNewsList] = useState([]);

  // Nếu admin login → chuyển sang trang Dashboard
  useEffect(() => {
    if (user?.id && user?.role?.name === "ADMIN") {
      message.info("Redirecting to Admin Dashboard");
      navigate("/admin/dashboard");
    }
  }, [user, navigate]);

  // Load toàn bộ tin tức
  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await fetchAllNewsAPI(1, 1000);
        setNewsList(res.data || []);
      } catch (error) {
        console.error("Error fetching news", error);
      }
    };

    loadNews();
  }, []);

  return (
    <Layout style={{ background: "white" }}>
      {/* Banner */}
      <Banner />

      <Content className="home-container">

        {/* ================== DANH MỤC =================== */}
        {/* <section className="home-section category-section">
          <div className="section-header">
            <h3>Danh mục sản phẩm</h3>
          </div>
          <div className="category-list">
            {["iPhone", "Samsung", "Xiaomi", "Oppo", "Vivo", "Phụ kiện"].map(
              (item, index) => (
                <div key={index} className="category-item">
                  <div className="category-img"></div>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>
        </section> */}

        {/* ================== TOP BÁN CHẠY =================== */}
        <section className="home-section bestseller-section">
          <div className="section-header">
            <h3>Sản phẩm bán chạy</h3>
            <span className="view-all">Xem tất cả</span>
          </div>
          <div className="product-grid">
            {[
              {
                name: "Micro Không Dây BOYA Magic",
                price: "2.300.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2024/02/2-86-400x400.png"
              },
              {
                name: "Micro Không Dây BOYA Mini 2",
                price: "1.490.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2025/11/2a-11-400x400.jpg"
              },
              {
                name: "Rode M2 | Micro cầm tay",
                price: "469.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2025/11/1-13-400x400.jpg"
              },
              {
                name: "Micro BOYA BY-M1 Pro II",
                price: "2.250.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2025/11/2a-10-400x400.jpg"
              },
              {
                name: "Micro Rode M1-S",
                price: "2.950.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2023/11/2-55.png"
              },
              {
                name: "Ổ cứng SSD NVMe Kioxia Exceria PRO",
                price: "3.300.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2023/11/2-46-400x400.png"
              },
              {
                name: "SWIT K15 | Màn hình LCD 15.6″, 1500 nits",
                price: "6.500.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2025/08/1-17.jpg"
              },
              {
                name: "Movmax Universal Ball Head Phone Holder",
                price: "5.200.000₫",
                image: "https://congngheshop.vn/wp-content/uploads/2025/05/Thiet-ke-chua-co-ten-13.jpg"
              }
            ].map((product, i) => (
              <div className="product-card" key={i}>
                <div className="product-img">
                  <img src={product.image} alt={product.name} />
                  <span className="badge">Bán chạy</span>
                </div>
                <p className="product-name">{product.name}</p>
                <p className="product-price">{product.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================== THƯƠNG HIỆU =================== */}
        <section className="home-section brand-section">
          <div className="section-header">
            <h3>Thương hiệu</h3>
          </div>
          <BrandList />
        </section>

        {/* ================== TIN TỨC =================== */}
        <section className="home-section news-section">
          <div className="section-header">
            <h3>Tin tức</h3>
          </div>

          <div className="news-list">
            {newsList.length > 0 ? (
              newsList.map((news) => (
                <div key={news.id} className="news-item">
                  <div className="news-img" >
                    <img style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",   // tên đúng: objectFit
                      borderRadius: "8px",
                    }}
                      src={news.coverImage ? `${import.meta.env.VITE_BACKEND_URL}/images/news-images/${news.coverImage}` : "/default-news.png"}
                      alt={news.title}
                    />
                  </div>
                  <h4>{news.title}</h4>
                  <p>{news.summary || news.content?.slice(0, 150) + "..."}</p>
                </div>
              ))
            ) : (
              <p>Đang tải tin tức...</p>
            )}
          </div>
        </section>


        {/* ================== 4 ICON TIỆN ÍCH =================== */}
        <section className="home-section feature-icons">
          <div className="feature-item">
            <FaShippingFast className="feature-icon" />
            <p>Giao hàng nhanh</p>
          </div>
          <div className="feature-item">
            <FaLock className="feature-icon" />
            <p>Thanh toán an toàn</p>
          </div>
          <div className="feature-item">
            <FaCheckCircle className="feature-icon" />
            <p>Bảo hành uy tín</p>
          </div>
          <div className="feature-item">
            <FaHeadset className="feature-icon" />
            <p>Hỗ trợ 24/7</p>
          </div>
        </section>

      </Content>
    </Layout>
  );
};

export default Home;
