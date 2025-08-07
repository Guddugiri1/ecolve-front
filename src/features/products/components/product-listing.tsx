'use client';

import SectionTitle from '@/components/global/SectionTitle';
import ContainerProvider from '@/providers/ContainerProvider';
import { useGetProducts } from '@/services/products/prducts.hook';
import React from 'react';
import { PRODUCTS_PER_PAGE } from '../constant';
import usePagination from '../hooks/usePagination';
import ProductCard from './product-card';
import ProductPagination from './product-pagination';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface Image {
  id: number;
  url: string;
  type: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

interface Shipping {
  weight_lbs: string | null;
  dimensions: {
    length: string | null;
    width: string | null;
    height: string | null;
  };
  origin: string;
  class: string;
}

interface Product {
  id: string;
  name: string;
  sku: string;
  slug: string;
  category: string;
  brand: string;
  status: string;
  visibility: string;
  short_description: string;
  full_description: string;
  price: string;
  sale_price: string | null;
  cost_price: string | null;
  quantity: number;
  stock_status: string;
  allow_backorders: number;
  min_order_quantity: number;
  max_order_quantity: number | null;
  shipping: Shipping;
  images: Image[];
  seo: any | null;
  tags: string[];
  variants: any[];
  created_at: string;
  updated_at: string;
}

const ProductListing: React.FC = () => {
  const { data: productListData, isFetching: isLoading, error }: any = useGetProducts();

  const {
    currentPage,
    totalPages,
    currentItems: currentProducts,
    handlePageChange,
  } = usePagination<Product>(productListData?.products || [], PRODUCTS_PER_PAGE);

  // Loading state
  if (isLoading) {
    return (
      <ContainerProvider>
        <SectionTitle title="Product Listing" />
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2 text-gray-600">Loading products...</span>
        </div>
      </ContainerProvider>
    );
  }

  // Error state
  if (error) {
    return (
      <ContainerProvider>
        <SectionTitle title="Product Listing" />
        <Alert variant="destructive" className="my-6">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load products. Please try again later.
          </AlertDescription>
        </Alert>
      </ContainerProvider>
    );
  }

  // Empty state
  if (!productListData?.products || productListData.products.length === 0) {
    return (
      <ContainerProvider>
        <SectionTitle title="Product Listing" />
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products found.</p>
          <p className="text-gray-500 mt-2">
            Check back later or try a different category.
          </p>
        </div>
      </ContainerProvider>
    );
  }

  // Success state
  return (
    <ContainerProvider>
      <SectionTitle title="Product Listing" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <ProductPagination
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </ContainerProvider>
  );
};

export default ProductListing;