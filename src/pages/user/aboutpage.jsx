import React from "react";
import { FaArrowLeft } from "react-icons/fa"; // Import biểu tượng mũi tên trái
import { Link } from "react-router-dom"; // Để tạo đường link về trang chủ
import "./aboutpage.css"; // Import CSS

const AboutPage = () => {
  return (
    <div className="aboutContainer">
      <section className="heroSection">
        <h1>Lịch sử TechZone</h1>
        <div className="heroImage">
          <img
            src="data:image/jpeg;base64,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"
            alt="TechZone"
            width="100%"
          />
        </div>
      </section>

      <section className="brandStory">
        <div className="storyContent">
          <h2>Lịch sử hình thành</h2>
          <p>
            TechZone được thành lập từ 5 thành viên đến từ các tỉnh thành khác
            nhau, với sứ mệnh mang đến cho người tiêu dùng những sản phẩm công
            nghệ chất lượng cao và dịch vụ chăm sóc khách hàng tận tâm. TechZone
            tập trung vào phân phối các dòng điện thoại thông minh của các hãng
            uy tín, nhằm đáp ứng nhu cầu ngày càng tăng về thiết bị di động trong
            đời sống hiện đại.
          </p>
        </div>
      </section>

      <section className="valuesSection">
        <h2>Giá trị cốt lõi</h2>
        <div className="valuesGrid">
          <div className="valueCard">
            <h3>Thiết kế</h3>
            <p>
              Thiết kế điện thoại hiện đại không chỉ tập trung vào hình thức mà
              còn chú trọng đến trải nghiệm người dùng và tính tiện lợi. Các yếu
              tố như chất liệu cao cấp, màn hình không viền, camera đa chức năng,
              và thiết kế thân thiện với người sử dụng đã tạo ra những sản phẩm
              có thể đáp ứng mọi nhu cầu từ công việc, giải trí đến tính thẩm mỹ.
            </p>
          </div>
          <div className="valueCard">
            <h3>Công nghệ</h3>
            <p>
              Công nghệ tiên tiến như 5G, AI, AR, cùng cải tiến về bảo mật và
              pin, giúp điện thoại trở thành công cụ mạnh mẽ trong cuộc sống.
            </p>
          </div>
          <div className="valueCard">
            <h3>Nhu cầu</h3>
            <p>
              Người tiêu dùng hiện nay tìm kiếm những chiếc điện thoại đáp ứng
              nhiều nhu cầu như hiệu suất, bảo mật và tính bền vững với môi
              trường.
            </p>
          </div>
        </div>
      </section>

      <section className="timelineSection">
        <h2>Lịch sử hình thành</h2>
        <div className="timeline">
          <div className="timelineItem">
            <h3>Tháng 8 - 2025</h3>
            <p>Các thành viên gặp gỡ và làm quen</p>
          </div>
          <div className="timelineItem">
            <h3>Tháng 9 - 2025</h3>
            <p>Công ty được thành lập</p>
          </div>
          <div className="timelineItem">
            <h3>Tháng 10 - 2025</h3>
            <p>TechZone Mobile ra mắt chính thức</p>
          </div>
          <div className="timelineItem">
            <h3>Hiện Tại</h3>
            <p>TechZone trở thành cửa hàng bán điện thoại hàng đầu tại Việt Nam</p>
          </div>
        </div>
      </section>

      <section className="brandStory">
        <div className="storyContent">
          <h2>Tầm nhìn của chúng tôi</h2>
          <p>
            Trong thời đại công nghệ, việc có một cửa hàng bán điện thoại online
            không chỉ là xu hướng mà là yêu cầu tất yếu đối với doanh nghiệp.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
