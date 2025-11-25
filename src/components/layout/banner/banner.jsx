/* eslint-disable react-hooks/immutability */
import React, { useEffect, useState } from "react";
import "./banner.css";

export default function Banner() {
    const images = [
        "https://shopcongnghe.com.vn/wp-content/uploads/Surface-Pro-8.jpg",
        "https://shopcongnghe.com.vn/wp-content/uploads/thinkb-1.jpg",
        "https://shopcongnghe.com.vn/wp-content/uploads/Dell-XPS-9310.jpg"
    ];

    const [current, setCurrent] = useState(0);

    // Auto slide mỗi 3 giây
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 3000);
        return () => clearInterval(timer);
    }, [current]);

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="banner-container">
            {/* Slider */}
            <div className="banner-main">
                <div
                    className="banner-slider"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {images.map((src, index) => (
                        <img key={index} src={src} alt={`Banner ${index}`} />
                    ))}
                </div>

                {/* Nút trái phải */}
                <button className="arrow left" onClick={prevSlide}>❮</button>
                <button className="arrow right" onClick={nextSlide}>❯</button>
            </div>

            {/* Banner phụ bên phải */}
            <div className="banner-side">
                <img
                    src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
                    alt="Small Banner 1"
                    className="small-banner"
                />
                <img
                    src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
                    alt="Small Banner 2"
                    className="small-banner"
                />
            </div>
        </div>
    );
}
