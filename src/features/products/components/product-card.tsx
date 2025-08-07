'use client';

import { useCartStore } from '@/stores/useProductStore';
import { formatPrice } from '@/utils/commonFunction';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { Loader2 } from 'lucide-react'; // Shadcn/UI icon for spinner
import { toast } from 'sonner';

// --- Type definitions from your original component ---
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
  dimensions: { length: string | null; width: string | null; height: string | null };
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
interface ProductCardProps {
  product: Product;
}


// --- The Updated Product Card Component ---
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // PRESERVED LOGIC: Add to cart function
  const handleAddToCart = () => {
    setLoading(true);
    setTimeout(() => {
      addItem({ ...product, quantity: 1 });
      toast('Added to Cart', {
        description: `${product.name} has been added to your cart.`,
        duration: 3000,
      });
      setLoading(false);
    }, 500);
  };

  // PRESERVED LOGIC: Navigation function
  const handleProductClick = () => {
    router.push(`/product/${product.id}`);
  };

  // PRESERVED LOGIC: Image fallback
  const imageUrl = product?.images?.[0]?.url ?? '/placeholder.jpg';

  return (
    // NEW UI: Modern card container with rounded corners, shadow, and hover effects
    <div className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-md group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

      {/* The image is still clickable, preserving your original navigation logic */}
      <div
        className="relative w-full h-64 overflow-hidden cursor-pointer"
        onClick={handleProductClick}
      >
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
        />
      </div>

      {/* Content container */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 h-14 flex items-center justify-center text-center">
          {product?.name}
        </h3>
        {/* PRESERVED LOGIC: Price formatting */}
        <p className="text-xl font-bold text-gray-900 mb-4 text-center">
          {formatPrice(Number(product?.price))}
        </p>

        {/* NEW UI: Button container with flexbox */}
        <div className="flex items-center gap-2">

          {/* Button 1: Add to Cart (Blue Gradient) */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-[#13d3ff] to-[#0099CC] text-white font-semibold py-2 px-3 rounded-lg hover:opacity-90 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                Adding...
              </>
            ) : (
              'Add to Cart'
            )}
          </button>

          {/* Button 2: View Details (Orange Gradient) */}
          <button
            onClick={handleProductClick}
            className="w-full bg-gradient-to-r from-[#FEB16D] to-[#F47C3F] text-white font-semibold py-2 px-3 rounded-lg hover:opacity-90 transition-opacity duration-300"
          >
            View Details
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;