import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { fetchAllBrandAPI } from "../../services/api.service";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./brandlist.css";

const SampleNextArrow = ({ className, style, onClick }) => (
  <div
    className={className}
    style={{
      ...style,
      display: "block",
      right: "-25px",
      zIndex: 2,
      width: "30px",
      height: "30px",
    }}
    onClick={onClick}
  />
);

const SamplePrevArrow = ({ className, style, onClick }) => (
  <div
    className={className}
    style={{
      ...style,
      display: "block",
      left: "-25px",
      zIndex: 2,
      width: "30px",
      height: "30px",
    }}
    onClick={onClick}
  />
);

const BrandList = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const res = await fetchAllBrandAPI();
        setBrands(res.data?.slice(0, 5) || []); // chỉ lấy 5 brand
      } catch (err) {
        console.error("Error loading brands:", err);
      }
    };
    loadBrands();
  }, []);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    ],
  };

  return (
    <div className="brand-slider-container">
      <Slider {...sliderSettings}>
        {brands.map((brand) => (
          <div key={brand.id} className="brand-card">
            <div className="brand-logo">
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/images/brand/${brand.logo}`}
                alt={brand.name}
              />
            </div>
            <p className="brand-name">{brand.name}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default BrandList;
