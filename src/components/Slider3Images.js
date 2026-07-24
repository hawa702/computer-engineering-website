import React, { useState, useEffect } from "react";


const images = [
  require("../img/images.jfif"),
  require("../img/images2.jfif"),
  require("../img/images3.jfif"),
  require("../img/images4.jpeg")
];

function Slider3Images() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 3) % images.length);
    }, 3000); 

    return () => clearInterval(interval);
  }, []);

  const visibleImages = [
    images[index],
    images[(index + 1) % images.length],
    images[(index + 2) % images.length],
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "15px",
        padding: "20px",
        flexWrap: "wrap",
      }}
    >

      {visibleImages.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`slider-${i}`}
          style={{
            width: "clamp(120px, 30vw, 250px)",
            height: "clamp(80px, 18vw, 150px)",
            objectFit: "cover",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            transition: "transform 0.5s ease",
            flex: "0 0 auto",
          }}
        />
      ))}

    </div>
  );
};

export default Slider3Images;
