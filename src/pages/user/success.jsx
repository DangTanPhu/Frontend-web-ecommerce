/* eslint-disable react-hooks/purity */
import React from "react";
import { useNavigate } from "react-router-dom";
import "./success.css";
import { CheckCircleOutlined } from "@ant-design/icons";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-box">
        <CheckCircleOutlined className="success-icon" />

        <h1>Thanh toán thành công!</h1>
        <p>
          Cảm ơn bạn đã đặt hàng.  
          Đơn hàng của bạn đang được xử lý và sẽ sớm giao đến bạn.
        </p>

        <div className="success-info">
          <div>
            <strong>Mã đơn hàng:</strong> #{Math.floor(Math.random() * 999999)}
          </div>
          <div>
            <strong>Phương thức:</strong> Thanh toán trực tuyến / Tiền mặt
          </div>
          <div>
            <strong>Trạng thái:</strong> Đã ghi nhận đơn hàng
          </div>
        </div>

        <div className="success-btns">
          <button onClick={() => navigate("/")}>Quay về trang chủ</button>
          <button className="outline" onClick={() => navigate("/orders")}>
            Xem đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
