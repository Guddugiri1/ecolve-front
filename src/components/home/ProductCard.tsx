import Image, { StaticImageData } from 'next/image';
import React from 'react';
import ProductBtn from '../global/ProductBtn';

interface ProductCardProps {
    title: string;
    image: StaticImageData;
    buttonVariant?: 'primary' | 'secondary';
}

const ProductCard: React.FC<ProductCardProps> = ({ title, image, buttonVariant }) => {
    return (
        // 1. Main card container. This div controls the overall shape, shadow, and hover effect.
        // `group` is used for the image zoom effect on hover.
        <div className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-md group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">

            {/* 2. Image container. `relative` is needed for the `fill` prop on the Next.js Image. */}
            <div className="relative w-full h-64 overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                />
            </div>

            {/* 3. Content container with padding and centered text. */}
            <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 h-14 flex items-center justify-center">
                    {title}
                </h3>
                {/* Using a more descriptive title for the button. */}
                <ProductBtn title="View Product" variant={buttonVariant} className='cursor-pointer w-full' />
            </div>
        </div>
    );
};

export default ProductCard;