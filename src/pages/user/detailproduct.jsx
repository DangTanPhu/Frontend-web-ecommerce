import React, { useState } from "react";
import "./detailproduct.css";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { Breadcrumb } from "antd";

const productHash = {
    id: "MOVMAX-001",
    name: "Movmax Universal Ball Head Phone Holder",
    price: 579000,
    status: "Còn hàng",
    description:
        "Giá đỡ điện thoại Movmax Universal Ball Head Phone Holder – thiết kế đầu bi xoay linh hoạt 360°, phù hợp cho gimbal, tripod và suction cup bracket.",
    specs: [
        "Chất liệu: ABS + Hợp kim nhôm + Silicon",
        "Kích thước: 65 x 58 x 26 mm",
        "Tương thích: Điện thoại (60–92mm)",
        "Xoay 360°",
        "Đệm silicon chống trầy",
        "Màu sắc: Đen viền bạc"
    ],
    category: ["Gimbal / Stabilizers"],
    brand: "MOVMAX",
    tags: ["Holder", "Movmax", "Ball Head"],
    images: [
        "https://congngheshop.vn/wp-content/uploads/2025/05/Thiet-ke-chua-co-ten-13.jpg",
        "https://congngheshop.vn/wp-content/uploads/2024/11/2-13-193x193.png",
        "https://congngheshop.vn/wp-content/uploads/2025/05/Thiet-ke-chua-co-ten-13.jpg",
        "https://congngheshop.vn/wp-content/uploads/2024/11/2-13-193x193.png"
    ]
};

const relatedProducts = [
    { id: 1, name: "Movmax Gimbal Pro", price: 890000, image: productHash.images[1] },
    { id: 2, name: "Movmax Suction Bracket", price: 299000, image: productHash.images[2] },
    { id: 3, name: "Movmax Mini Tripod", price: 349000, image: productHash.images[3] }
];

const ProductDetail = () => {
    const [quantity, setQuantity] = useState(1);
    const [selectedImg, setSelectedImg] = useState(productHash.images[0]);
    const [comment, setComment] = useState("");
    const [reviews, setReviews] = useState([
        { user: "Anh Phú", text: "Sản phẩm chắc chắn, rất đáng tiền!" },
        { user: "Duy", text: "Xoay mượt, không rung khi chạy xe." }
    ]);

    const increase = () => setQuantity(q => q + 1);
    const decrease = () => setQuantity(q => (q > 1 ? q - 1 : 1));

    const addToCart = () => {
        console.log("HASH CART:", {
            productId: productHash.id,
            name: productHash.name,
            quantity,
            total: productHash.price * quantity
        });
        alert("Đã thêm vào giỏ!");
    };

    const submitReview = () => {
        if (!comment) return;
        setReviews([...reviews, { user: "Bạn", text: comment }]);
        setComment("");
    };

    return (
        <div>
            <Breadcrumb
                style={{ margin: "15px auto", maxWidth: 1200 }}
                items={[{ title: "Trang chủ" }, { title: "Sản phẩm" }, { title: productHash.name }]}
            />

            <div className="product-container">

                {/* LEFT IMAGE */}
                <div className="product-left">
                    <img src={selectedImg} className="main-img" />
                    <div className="thumbs">
                        {productHash.images.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                className={selectedImg === img ? "active" : ""}
                                onClick={() => setSelectedImg(img)}
                            />
                        ))}
                    </div>
                </div>

                {/* RIGHT INFO */}
                <div className="product-right">
                    <h1>{productHash.name}</h1>
                    <p className="price">{productHash.price.toLocaleString()} ₫</p>
                    <p className="status">
                        Tình trạng: <span className="in-stock">{productHash.status}</span>
                    </p>

                    <p className="desc">{productHash.description}</p>

                    <ul className="specs">
                        {productHash.specs.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>

                    <div className="quantity-box">
                        <span>Số lượng</span>
                        <button onClick={decrease}>−</button>
                        <input value={quantity} readOnly />
                        <button onClick={increase}>+</button>
                    </div>

                    <button className="cart-btn" onClick={addToCart}>
                        <ShoppingCartOutlined /> Thêm vào giỏ
                    </button>

                    <div className="meta">
                        <p><b>Danh mục:</b> {productHash.category.join(", ")}</p>
                        <p><b>Thương hiệu:</b> {productHash.brand}</p>
                        <p><b>Thẻ:</b> {productHash.tags.join(", ")}</p>
                    </div>
                </div>
            </div>

            {/* REVIEWS */}
            <div className="review-section">
                <h2 className="review-title">Đánh giá & Bình luận</h2>

                <div className="review-list">
                    {reviews.length === 0 ? (
                        <p className="no-review">Chưa có đánh giá nào.</p>
                    ) : (
                        reviews.map((r, i) => (
                            <div key={i} className="review-item">
                                <div className="review-avatar">
                                    {r.user.charAt(0).toUpperCase()}
                                </div>
                                <div className="review-content">
                                    <div className="review-header">
                                        <span className="review-user">{r.user}</span>
                                        <span className="review-time">Vừa xong</span>
                                    </div>
                                    <div className="review-text">{r.text}</div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="review-form">
                    <textarea
                        placeholder="Viết cảm nhận của bạn..."
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                    />
                    <button onClick={submitReview}>Gửi đánh giá</button>
                </div>
            </div>
            {/* RELATED */}
            <div className="related">
                <h2>Sản phẩm tương tự</h2>
                <div className="related-list">
                    {relatedProducts.map(p => (
                        <div key={p.id} className="related-item">
                            <img src={p.image} />
                            <h4>{p.name}</h4>
                            <p>{p.price.toLocaleString()} ₫</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default ProductDetail;
