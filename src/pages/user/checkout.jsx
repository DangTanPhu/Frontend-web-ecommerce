import React, { useState } from "react";
import "./checkout.css";
import { Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";

// Giả lập dữ liệu giỏ hàng
const initialOrderDetails = [
  { id: 1, productName: "Laptop Dell XPS", price: 1200000, quantity: 1 },
  { id: 2, productName: "iPhone 15 Pro", price: 999000, quantity: 2 },
];

const Checkout = ({ userId = 123 }) => {
    const navigate = useNavigate()
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [receiverAddress, setReceiverAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [orderDetails] = useState(initialOrderDetails);

  // Thông tin thẻ
  const [bank, setBank] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expire, setExpire] = useState("");
  const [cvv, setCvv] = useState("");

  const subtotal = orderDetails.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingFee = subtotal > 0 ? 50000 : 0;
  const totalPrice = subtotal + shippingFee;

  const validateCard = () => {
    if (!bank || !cardNumber || !cardName || !expire || !cvv) {
      alert("Vui lòng nhập đầy đủ thông tin thẻ!");
      return false;
    }
    if (cardNumber.length < 12) {
      alert("Số thẻ không hợp lệ!");
      return false;
    }
    return true;
  };

  const handleCheckout = () => {
    if (!receiverName || !receiverPhone || !receiverAddress) {
      alert("Vui lòng điền đầy đủ thông tin người nhận!");
      return;
    }

    if (paymentMethod === "CARD" && !validateCard()) return;

    const order = {
      id: Math.floor(Math.random() * 1_000_000),
      totalPrice,
      receiverAddress,
      receiverName,
      receiverPhone,
      status: "PENDING",
      paymentMethod,
      paymentStatus: "PAYMENT_UNPAID",
      paymentRef: paymentMethod === "CARD" ? `${bank}-${cardNumber.slice(-4)}` : null,
      userId,
      orderDetails,
      purchaseHistories: [],
      inventoryRecords: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    console.log("Order HashCode:", order);
    navigate("/success" )
  };

  return (
    <>
      <Breadcrumb
        style={{ margin: "16px 0", width: "100%", maxWidth: 1400, marginLeft: "120px" }}
        items={[{ title: "Home" }, { title: "Checkout" }]}
      />

      <div className="checkout-container">
        <h1>Thanh toán</h1>

        <div className="checkout-layout">

          {/* LEFT 70% */}
          <div className="checkout-left">
            <h2>Thông tin người nhận</h2>
            <input placeholder="Tên người nhận" onChange={e => setReceiverName(e.target.value)} />
            <input placeholder="Số điện thoại" onChange={e => setReceiverPhone(e.target.value)} />
            <input placeholder="Địa chỉ nhận hàng" onChange={e => setReceiverAddress(e.target.value)} />

            <h2>Phương thức thanh toán</h2>
            <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
              <option value="CASH">Tiền mặt khi nhận hàng</option>
              <option value="CARD">Thanh toán bằng thẻ</option>
            </select>

            {paymentMethod === "CARD" && (
              <div className="bank-box">
                <select onChange={e => setBank(e.target.value)}>
                  <option value="">-- Chọn ngân hàng --</option>
                  <option value="VCB">Vietcombank</option>
                  <option value="TCB">Techcombank</option>
                  <option value="BIDV">BIDV</option>
                  <option value="ACB">ACB</option>
                  <option value="MB">MBBank</option>
                  <option value="VPB">VPBank</option>
                  <option value="VIB">VIB</option>
                </select>

                <input placeholder="Số thẻ" onChange={e => setCardNumber(e.target.value)} />
                <input placeholder="Tên chủ thẻ" onChange={e => setCardName(e.target.value)} />
                <input placeholder="Ngày hết hạn (MM/YY)" onChange={e => setExpire(e.target.value)} />
                <input type="password" placeholder="CVV" onChange={e => setCvv(e.target.value)} />
              </div>
            )}
          </div>

          {/* RIGHT 30% */}
          <div className="checkout-right">
            <h2>Đơn hàng</h2>

            {orderDetails.map(item => (
              <div key={item.id} className="checkout-item">
                <span>{item.productName} x {item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString()} đ</span>
              </div>
            ))}

            <hr />
            <p>Tạm tính <span>{subtotal.toLocaleString()} đ</span></p>
            <p>Phí vận chuyển <span>{shippingFee.toLocaleString()} đ</span></p>
            <h3>Tổng <span>{totalPrice.toLocaleString()} đ</span></h3>

            <button className="checkout-btn" onClick={handleCheckout}>
              Xác nhận đặt hàng
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Checkout;
