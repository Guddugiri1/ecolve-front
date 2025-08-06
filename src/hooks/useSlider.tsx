import { useEffect, useState } from "react";

export const useSlider = (totalSlides: number, intervalTime = 5000) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, intervalTime);
    return () => clearInterval(interval);
  }, [totalSlides, intervalTime]);

  return { currentIndex, nextSlide };
};
