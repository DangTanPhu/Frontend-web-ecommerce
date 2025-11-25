import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import "./footer.css";
import { Divider } from "antd";

export default function Footer({ accentText = "Tech Zone", year = new Date().getFullYear() }) {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */} 
        <div className="footer-brand">
          <div className="brand-icon">TZ</div>
          <div>
            <h3 className="brand-title">{accentText}</h3>
            <p className="brand-sub">Chất lượng · Nhanh Chóng · Đảm bảo</p>
          </div>
        </div>

        <p className="brand-desc">
          Chúng tôi phục vụ những sản phẩm chất lượng , giao hàng nhanh chóng,đảm bảo nhất cho khách hàng.
        </p>

        {/* Social */}
        <div className="footer-social">
          <a href="#" aria-label="Facebook" className="social-btn">

            <FaFacebook />

          </a>
          <a href="#" aria-label="Instagram" className="social-btn">
            <FaInstagram />
          </a>

          <a href="#" aria-label="Twitter" className="social-btn">
            <FaTwitter />
          </a>
        </div>

        {/* Links */}
        <div className="footer-grid">
          <div>
            <h4 className="footer-title">Sản phẩm</h4>
            <ul>
              <li><a href="#">Laptop</a></li>
              <li><a href="#">Điện thoại</a></li>
              <li><a href="#">Máy tính bảng</a></li>
              <li><a href="#">Phụ kiện</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Cửa hàng</h4>
            <ul>
              <li><a href="#">Tìm cửa hàng</a></li>
              <li><a href="#">Giờ mở cửa</a></li>
              <li><a href="#">Sự kiện</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Hỗ trợ</h4>
            <ul>
              <li><a href="#">Liên hệ</a></li>
              <li><a href="#">Chính sách</a></li>
              <li><a href="#">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Đăng ký</h4>
            <p className="signup-desc">Nhận khuyến mãi và tin tức mới nhất.</p>
            <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email của bạn" />
              <button>Đăng ký</button>
            </form>
          </div>
        </div>
        <Divider style={{background:"black"}}/>
        {/* bottom bar */}
        <div className="footer-bottom">
          <p>© {year} {accentText}. Bảo lưu mọi quyền.</p>
          <div className="bottom-links">
            <a href="#">Điều khoản</a>
            <a href="#">Chính sách bảo mật</a>
            <a href="#">Trợ giúp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
