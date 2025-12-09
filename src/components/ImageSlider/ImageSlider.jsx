import React from "react";
import Slider from "react-slick";
import "./ImageSlider.css";

// Custom Next Arrow
const NextArrow = ({ onClick }) => {
  return (
    <button
      className="slick-arrow next-arrow"
      onClick={onClick}
      aria-label="Next Slide"
    >
      ›
    </button>
  );
};

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => {
  return (
    <button
      className="slick-arrow prev-arrow"
      onClick={onClick}
      aria-label="Previous Slide"
    >
      ‹
    </button>
  );
};

const ImageSlider = ({ images = [] }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2800,
    pauseOnHover: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    lazyLoad: "ondemand",
    accessibility: true,

    responsive: [
      {
        breakpoint: 768, // mobile
        settings: {
          arrows: false, // hide arrows on phone
        },
      },
    ],
  };

  return (
    <div className="image-slider">
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index} className="slide">
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              loading="lazy"
              className="slide-img"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;