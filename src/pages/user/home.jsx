// src/pages/Home.js
import React, { useContext, useEffect } from "react";
import { Layout, message } from "antd";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../components/context/auth.context";
import Banner from "../../components/layout/banner/banner";
import './home.css'
const { Content } = Layout;
import BrandList from "./brandlist";
const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Nếu admin login → chuyển sang trang Dashboard
  useEffect(() => {
    if (user?.id && user?.role?.name === "ADMIN") {
      message.info("Redirecting to Admin Dashboard");
      navigate("/admin/dashboard");
    }
  }, [user, navigate]);

  return (
    <Layout style={{ background: "white" }}>

      {/* Banner */}
      <Banner />

      <Content className="home-container">

        {/* ================== DANH MỤC =================== */}
        <section className="home-section category-section">
          <div className="section-header">
            <h3>Danh mục sản phẩm</h3>
          </div>

          <div className="category-list">
            {/* Demo 6 danh mục – bạn fetch API rồi loop */}
            {["iPhone", "Samsung", "Xiaomi", "Oppo", "Vivo", "Phụ kiện"].map(
              (item, index) => (
                <div key={index} className="category-item">
                  <div className="category-img"></div>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>
        </section>

        {/* ================== TOP BÁN CHẠY =================== */}
        <section className="home-section bestseller-section">
          <div className="section-header">
            <h3>Sản phẩm bán chạy</h3>
            <span className="view-all">Xem tất cả</span>
          </div>

          <div className="product-grid">
            {/* Hiển thị 8 sản phẩm */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="product-card" key={i}>
                <div className="product-img"></div>
                <p className="product-name">Sản phẩm {i + 1}</p>
                <p className="product-price">10.000.000₫</p>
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
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="news-item">
                <div className="news-img"></div>
                <h4>Tiêu đề tin tức {i + 1}</h4>
                <p>Mô tả tin tức ngắn gọn...</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================== 4 ICON TIỆN ÍCH =================== */}
        <section className="home-section feature-icons">
          <div className="feature-item">
            <i className="icon fast-delivery"></i>
            <p>Giao hàng nhanh</p>
          </div>
          <div className="feature-item">
            <i className="icon safe-payment"></i>
            <p>Thanh toán an toàn</p>
          </div>
          <div className="feature-item">
            <i className="icon warranty"></i>
            <p>Bảo hành uy tín</p>
          </div>
          <div className="feature-item">
            <i className="icon support"></i>
            <p>Hỗ trợ 24/7</p>
          </div>
        </section>

      </Content>
    </Layout>
  );
};

export default Home;
