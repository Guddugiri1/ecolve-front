'use client';

import { useCartStore } from '@/stores/useProductStore';
import { formatPrice } from '@/utils/commonFunction';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { Loader2 } from 'lucide-react'; // Shadcn/UI icon for spinner
import { toast } from 'sonner';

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

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, items } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = () => {
    setLoading(true);
    // Simulate async add-to-cart action with 0.5s delay
    setTimeout(() => {
      addItem({ ...product, quantity: 1 }); // Add product with initial quantity of 1
      toast(
        'Added to Cart',
        {
          description: `${product.name} has been added to your cart.`,
          duration: 3000, // Toast disappears after 3 seconds
        });
      setLoading(false);
    }, 500); // 0.5-second delay
  };

  const handleProductClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <Image
        src={product?.images?.[0]?.url ?? '/placeholder.jpg'} // Fallback image
        alt={product.name}
        width={300}
        height={192}
        className="w-full h-48 object-cover cursor-pointer"
        onClick={handleProductClick}
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product?.name}</h3>
        <p className="text-gray-600 mb-4">{formatPrice(Number(product?.price))}</p>
        <button
          onClick={handleAddToCart}
          className="w-full bg-accent text-white py-2 rounded-lg hover:bg-primary transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Adding...
            </div>
          ) : (
            'Add to Cart'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;