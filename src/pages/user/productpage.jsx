// ProductPage.jsx
import React, { useState } from "react";
import './ProductPage.css';
import { Breadcrumb } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";

const initialProducts = [
    {
        id: 1,
        name: "Micro Không Dây BOYA Magic",
        price: "2.300.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2024/02/2-86-400x400.png"
    },
    {
        id: 3,
        name: "Rode M2 | Micro cầm tay",
        price: "469.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/11/1-13-400x400.jpg"
    },
    {
        id: 4,
        name: "Micro BOYA BY-M1 Pro II",
        price: "2.250.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/11/2a-10-400x400.jpg"
    },
    {
        id: 5,
        name: "Micro Rode M1-S",
        price: "2.950.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2023/11/2-55.png"
    },
    {
        id: 6,
        name: "Ổ cứng SSD NVMe Kioxia Exceria PRO",
        price: "3.300.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2023/11/2-46-400x400.png"
    },
    {
        id: 7,
        name: "SWIT K15 | Màn hình LCD 15.6″, 1500 nits",
        price: "6.500.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/08/1-17.jpg"
    },
    {
        id: 8,
        name: "Movmax Universal Ball Head Phone Holder",
        price: "5.200.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/05/Thiet-ke-chua-co-ten-13.jpg"
    },
    {
        id: 9,
        name: "Rode M2 | Micro cầm tay",
        price: "469.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/11/1-13-400x400.jpg"
    },
    {
        id: 10,
        name: "SWIT K15 | Màn hình LCD 15.6″, 1500 nits",
        price: "6.500.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/08/1-17.jpg"
    },
    {
        id: 11,
        name: "Micro Không Dây BOYA Magic",
        price: "2.300.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2024/02/2-86-400x400.png"
    },
    {
        id: 12,
        name: "Movmax Universal Ball Head Phone Holder",
        price: "5.200.000₫",
        image: "https://congngheshop.vn/wp-content/uploads/2025/05/Thiet-ke-chua-co-ten-13.jpg"
    },
];

const ProductPage = () => {
    const [search, setSearch] = useState("");

    const filteredProducts = initialProducts
        .filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 12); // chỉ lấy 12 sản phẩm

    return (
        <div>
            <Breadcrumb
                style={{ margin: "16px 0", width: "100%", maxWidth: 1400, marginLeft: "100px" }}
                items={[{ title: "Home" }, { title: "Sản Phẩm" }]}
            />
            <div className="product-page">


                <div className="sidebar">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Tìm kiếm sản phẩm..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="filter-section">
                        <h4>Lọc theo giá</h4>
                        <button>0 - 1,000,000 ₫</button>
                        <button>1,000,000 - 3,000,000 ₫</button>
                        <button>3,000,000 - 5,000,000 ₫</button>
                        <button>Trên 5,000,000 ₫</button>
                    </div>
                </div>

                <div className="product-grid">

                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">
                                <img src={product.image} alt={product.name} />
                                <div className="add-cart">
                                    <button>+</button>
                                </div>
                            </div>
                            <h3>{product.name}</h3>
                            <p className="price">{product.price} ₫</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
