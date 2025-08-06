"use client";
import { useEffect, useState } from "react";
import product1 from "../../../public/home/plates/image1.webp";
import product2 from "../../../public/home/plates/image2.webp";
import product3 from "../../../public/home/plates/image3.webp";
import product4 from "../../../public/home/plates/image4.webp";
import SectionTitle from "../global/SectionTitle";
import ProductCard from "./ProductCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const products = [
    {
        title: "Compostable Square Plates",
        image: product1,
    },
    {
        title: "Compostable Round Plates",
        image: product2,
    },
    {
        title: "Compostable Round Bowls",
        image: product3,
    },
    {
        title: "Eco-Friendly Palm Leaf Plates",
        image: product4,
    },
    {
        title: "Eco-Friendly Palm Leaf Plates",
        image: product4,
    },
    {
        title: "Eco-Friendly Palm Leaf Plates",
        image: product4,
    },
    {
        title: "Eco-Friendly Palm Leaf Plates",
        image: product4,
    },
    {
        title: "Eco-Friendly Palm Leaf Plates",
        image: product4,
    },
];

export default function CompostableProducts() {
    const [currentPage, setCurrentPage] = useState(0);
    const [screenSize, setScreenSize] = useState<"mobile" | "medium" | "desktop">("desktop");

    const productsPerPageMobile = 1; // 1 product per page on mobile (<640px)
    const productsPerPageMedium = 2; // 2 products per page on medium (640px-1023px)
    const productsPerPageDesktop = 4; // 4 products per page on desktop (≥1024px)

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 640) {
                setScreenSize("mobile");
            } else if (width >= 640 && width < 1024) {
                setScreenSize("medium");
            } else {
                setScreenSize("desktop");
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const productsPerPage =
        screenSize === "mobile"
            ? productsPerPageMobile
            : screenSize === "medium"
                ? productsPerPageMedium
                : productsPerPageDesktop;

    const handlePrev = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNext = () => {
        if ((currentPage + 1) * productsPerPage < products.length) {
            setCurrentPage(currentPage + 1);
        }
    };

    const startIndex = currentPage * productsPerPage;
    const currentProducts = products.slice(startIndex, startIndex + productsPerPage);

    return (
        <section className="pb-10 bg-background relative overflow-hidden">
            {/* Carousel Area */}
            <div className="flex items-center justify-center relative w-full max-w-7xl mx-auto">
                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 w-full">
                    {/* Left Arrow - UPDATED */}
                    <button
                        onClick={handlePrev}
                        disabled={currentPage === 0}
                        className="absolute left-0 top-[44%] transform -translate-y-1/2 z-10 
                                   text-white p-3 rounded-full disabled:opacity-50 
                                   bg-gradient-to-b from-[#13d3ff] to-[#0099CC] 
                                   hover:from-[#FEB16D] hover:to-[#F47C3F] 
                                   transition-all duration-300"
                        aria-label="Previous Product"
                    >
                        <FaArrowLeft className="w-5 h-5" />
                    </button>

                    {currentProducts.map((product, idx) => (
                        <div key={idx} className="flex justify-center">
                            <ProductCard
                                title={product.title}
                                image={product.image}
                                buttonVariant="secondary"
                            />
                        </div>
                    ))}

                    {/* Right Arrow - UPDATED */}
                    <button
                        onClick={handleNext}
                        disabled={(currentPage + 1) * productsPerPage >= products.length}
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