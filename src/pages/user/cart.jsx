import React, { useState } from "react";
import "./cart.css";
import { Breadcrumb } from "antd";
import { useNavigate } from "react-router-dom";


const initialCart = [
    { id: 1, name: "Laptop Dell XPS", price: 1200000, quantity: 1, image: "data:image/webp;base64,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" },
    { id: 2, name: "iPhone 15 Pro", price: 999000, quantity: 2, image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-family-hero" },
];

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState(initialCart);

    const increment = (id) => {
        setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
    };

    const decrement = (id) => {
        setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } : item));
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = subtotal > 0 ? 50 : 0; // ví dụ phí vận chuyển cố định
    const totalBill = subtotal + shippingFee;


    const handleCheckout = () => {
        navigate("/checkout", {
            state: {
                cartItems,
                subtotal,
                shippingFee,
                totalBill
            }
        });
    };


    return (
        <div>
            <Breadcrumb
                style={{ margin: "16px 0", width: "100%", maxWidth: 1400, marginLeft: "120px" }}
                items={[{ title: "Home" }, { title: "Giỏ hàng" }]}
            />
            <div className="cart-container">
                <h1>Giỏ hàng của bạn</h1>
                {cartItems.length === 0 ? (
                    <p className="empty-cart">Giỏ hàng trống!</p>
                ) : (
                    <div className="cart-layout">
                        <div className="cart-left">
                            {cartItems.map(item => (
                                <div className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.name} />
                                    <div className="item-details">
                                        <h3>{item.name}</h3>
                                        <p>Giá: {item.price} đ</p>
                                        <div className="quantity">
                                            <button onClick={() => decrement(item.id)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => increment(item.id)}>+</button>
                                        </div>
                                        <button className="remove-btn" onClick={() => removeItem(item.id)}>Xóa</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="cart-right">
                            <h2>Đơn hàng</h2>
                            <p>Subtotal: <span>{subtotal} đ</span></p>
                            <p>Phí vận chuyển: <span>{shippingFee} đ</span></p>
                            <hr />
                            <h3>Tổng bill: <span>{totalBill} đ</span></h3>
                            <button className="checkout-btn" onClick={handleCheckout}>Thanh toán</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
