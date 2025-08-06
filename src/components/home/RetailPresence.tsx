"use client";

import Image from "next/image";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import SectionTitle from "../global/SectionTitle";

import image1 from "../../../public/home/brands/image1.webp";
import image2 from "../../../public/home/brands/image2.webp";
import image3 from "../../../public/home/brands/image3.webp";
import image4 from "../../../public/home/brands/image4.webp";
import image5 from "../../../public/home/brands/image5.webp";
import image6 from "../../../public/home/brands/image6.webp";

const brands = [
  { image: image1, alt: "Food Lion" },
  { image: image2, alt: "Giant" },
  { image: image3, alt: "Save Mart Companies" },
  { image: image4, alt: "Gristedes" },
  { image: image5, alt: "Lassens" },
  { image: image6, alt: "Rouses Markets" },
];

export default function RetailPresence() {
  const [currentPage, setCurrentPage] = useState(0);
  const brandsPerPage = 6; // 6 brands per page (you can adjust)

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if ((currentPage + 1) * brandsPerPage < brands.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  const startIndex = currentPage * brandsPerPage;
  const currentBrands = brands.slice(startIndex, startIndex + brandsPerPage);

  return (
    <section className="pb-10 bg-white">
      <div className="max-w-7xl mx-auto text-center px-4 relative">
        <SectionTitle title="Check out our retail presence" />
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-8 items-center">
          {/* <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="bg-emerald-800 absolute left-4 hover:bg-emerald-900 text-white p-3 rounded-md disabled:opacity-50"
          >
            <FaArrowLeft />
          </button> */}
          {currentBrands.map((brand, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative w-28 h-12 md:w-32 md:h-16 flex items-center justify-center mx-auto"
            >
              <Image
                src={brand.image}
                alt={brand.alt}
                fill
                className="object-contain"
              />
            </motion.div>
          ))}
          {/* <button
            onClick={handleNext}
            disabled={(currentPage + 1) * brandsPerPage >= brands.length}
            className="bg-emerald-800 absolute right-4 hover:bg-emerald-900 text-white p-3 rounded-md disabled:opacity-50"
          >
            <FaArrowRight />
          </button> */}
        </div>
      </div>
    </section>
  );
}
