"use client";

import Image from "next/image";
import ProductBtn from "../global/ProductBtn";
import { SLIDE_CONTENTS } from "@/utils/constant";
import { useSlider } from "@/hooks/useSlider";
import { motion, AnimatePresence } from "framer-motion";

const HeroSlider = () => {
  const { currentIndex } = useSlider(SLIDE_CONTENTS.length);

  const slide = SLIDE_CONTENTS[currentIndex];

  return (
    <div className="relative w-full h-[60dvh] md:h-[80dvh] overflow-hidden">
      <div className="absolute inset-0 bg-opacity-30" />
      <Image
        src={slide.image}
        alt="Slide background"
        fill
        style={{ objectFit: "cover" }}
        className="absolute inset-0 opacity-85 z-0 transition-opacity duration-700"
      />
      <div className="relative z-10 flex flex-col items-start justify-center h-full text-start container mx-auto px-4 max-w-7xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-transparent bg-clip-text mb-4">
              {slide.title} <br />
              <span className="bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-transparent bg-clip-text">
                {slide.highlight}
              </span>
            </h2>
            <p className="text-white text-lg md:text-xl mb-6 max-w-2xl">
              {slide.description}
            </p>
            <ProductBtn
              title={slide.buttonText}
              variant="primary"
              className="!w-fit !px-6"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div >
  );
};

export default HeroSlider;
