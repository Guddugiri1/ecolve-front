import { PRODUCTS_PER_PAGE } from "@/utils/constant";
import { useState } from "react";

export function usePagination(items: any[], screenSize: "mobile" | "medium" | "desktop") {
    const [currentPage, setCurrentPage] = useState(0);
    const productsPerPage = PRODUCTS_PER_PAGE[screenSize];
    const maxPage = Math.ceil(items.length / productsPerPage) - 1;

    const handlePrev = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 0));
    };

    const handleNext = () => {
        setCurrentPage((prev) => Math.min(prev + 1, maxPage));
    };

    const paginatedItems = items.slice(
        currentPage * productsPerPage,
        currentPage * productsPerPage + productsPerPage
    );

    return {
        currentPage,
        handlePrev,
        handleNext,
        paginatedItems,
        isPrevDisabled: currentPage === 0,
        isNextDisabled: currentPage >= maxPage,
    };
}