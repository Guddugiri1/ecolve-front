"use client";
import { usePagination } from "@/hooks/usePagination";
import { BREAKPOINTS } from "@/utils/constant";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import product1 from "../../../public/home/products/product1.webp";
import product2 from "../../../public/home/products/product2.webp";
import product3 from "../../../public/home/products/product3.webp";
import product4 from "../../../public/home/products/product4.webp";
import product5 from "../../../public/home/products/product5.webp";
import SectionTitle from "../global/SectionTitle";
import ProductCard from "./ProductCard";

// ------------------ Constants ------------------
const PRODUCTS = [
    { title: "Tree-Free Flushable", image: product1 },
    { title: "Sandwich Ziplock Bags", image: product2 },
    { title: "Tree-Free Toilet Paper", image: product3 },
    { title: "Tree-Free Facial Tissue", image: product4 },
    { title: "Another Facial Tissue", image: product5 },
    { title: "Another Facial Tissue", image: product5 },
    { title: "Another Facial Tissue", image: product5 },
    { title: "Another Facial Tissue", image: product5 },

];

// ------------------ Component ------------------
export default function BestProductsSection() {
    const [screenSize, setScreenSize] = useState<"mobile" | "medium" | "desktop">("desktop");

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < BREAKPOINTS.mobile) setScreenSize("mobile");
            else if (width < BREAKPOINTS.desktop) setScreenSize("medium");
            else setScreenSize("desktop");
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const {
        currentPage,
        handlePrev,
        handleNext,
        paginatedItems,
        isPrevDisabled,
        isNextDisabled,
    } = usePagination(PRODUCTS, screenSize);

    return (
        <section className="pb-10 bg-background relative overflow-hidden">
            <SectionTitle title="The very best of our awesome range" />

            <div className="flex items-center justify-center relative w-full max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 w-full">
                    {/* --- Left Arrow (Updated) --- */}
                    <button
                        onClick={handlePrev}
                        disabled={isPrevDisabled}
                        className="absolute left-0 top-[44%] transform -translate-y-1/2 z-10 
                                   text-white p-3 rounded-full disabled:opacity-50 
                                   bg-gradient-to-b from-[#13d3ff] to-[#0099CC] 
                                   hover:from-[#FEB16D] hover:to-[#F47C3F]
                                   transition-all duration-300"
                        aria-label="Previous Product"
                    >
                        <FaArrowLeft className="w-5 h-5" />
                    </button>

                    {/* Product Cards */}
                    {paginatedItems.map((product, idx) => (
                        <div key={idx} className="flex justify-center">
                            <ProductCard {...product} buttonVariant="secondary" />
                        </div>
                    ))}

                    {/* --- Right Arrow (Updated) --- */}
                    <button
                        onClick={handleNext}
                        disabled={isNextDisabled}
                        className="absolute right-0 top-[44%] transform -translate-y-1/2 z-10 
                                   text-white p-3 rounded-full disabled:opacity-50 
                                   bg-gradient-to-b from-[#13d3ff] to-[#0099CC] 
                                   hover:from-[#FEB16D] hover:to-[#F47C3F]
                                   transition-all duration-300"
                        aria-label="Next Product"
                    >
                        <FaArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}