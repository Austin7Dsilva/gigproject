import React, { useState } from "react";
import "../Carousel.css";

const Slider = () => {
    const [activeIndex, setActiveIndex] = useState(2);
    const items = [
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img1.svg?updatedAt=1755600723367",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img2.svg?updatedAt=1755600723369",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img3.svg?updatedAt=1755600723259",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img4.svg?updatedAt=1755600723312",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img5.svg?updatedAt=1755600723206",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img1.svg?updatedAt=1755600723367",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img2.svg?updatedAt=1755600723369",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img3.svg?updatedAt=1755600723259",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img4.svg?updatedAt=1755600723312",
        },
        {
            img: "https://ik.imagekit.io/ugdlmxlzt/img5.svg?updatedAt=1755600723206",
        },
    ];

    const getItemStyle = (index) => {
        const distance = Math.abs(index - activeIndex);

        if (index === activeIndex) {
            return {
                transform: "none",
                zIndex: 10,
                filter: "none",
                opacity: 1,
            };
        }

        if (distance > 2) {
            return {
                transform: `translateX(${
                    index > activeIndex ? 360 : -360
                }px) scale(0.4)`,
                zIndex: -distance,
                filter: "blur(5px)",
                opacity: 0,
            };
        }

        const translateX =
            index > activeIndex ? 120 * distance : -120 * distance;
        const scale = 1 - 0.2 * distance;
        const rotateY = index > activeIndex ? "-1deg" : "1deg";

        return {
            transform: `translateX(${translateX}px) scale(${scale}) perspective(16px) rotateY(${rotateY})`,
            zIndex: 10 - distance,
            filter: "blur(5px)",
            opacity: 0.6,
        };
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1 < items.length ? prev + 1 : prev));
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
    };

    return (
        <div className="slider-container">
            <div className="slider">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="slider-item"
                        style={getItemStyle(index)}
                    >
                        <img
                            src={item.img}
                            alt={`Slide ${index + 1}`}
                            className="slider-image"
                            loading="lazy"
                        />
                    </div>
                ))}
                <button className="slider-btn next" onClick={handleNext}>
                    &gt;
                </button>
                <button className="slider-btn prev" onClick={handlePrev}>
                    &lt;
                </button>
            </div>
        </div>
    );
};

export default Slider;
