import React from 'react';

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

const ProductPagination: React.FC<ProductPaginationProps> = ({
  currentPage,
  totalPages,
  handlePageChange,
}) => {
  return (
    <div className="mt-10 flex justify-center space-x-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`px-4 py-2 rounded-lg cursor-pointer ${
            currentPage === page
              ? 'bg-accent text-white'
              : 'bg-white text-gray-700 '
          } transition duration-300`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default ProductPagination;
