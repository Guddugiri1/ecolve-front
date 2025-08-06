import Image, { StaticImageData } from 'next/image';
import React from 'react'
import ProductBtn from '../global/ProductBtn';
interface ProductCardProps {
    title: string;
    image: StaticImageData;
    buttonVariant?: 'primary' | 'secondary';
}

const ProductCard: React.FC<ProductCardProps> = ({ title, image ,buttonVariant}) => {
    return (
        <div className="flex flex-col rounded-2xl bg-background ">
            <figure className="flex justify-center items-center rounded-2xl">
                <Image src={image} alt={title} width={400} />
            </figure>
            <div className="flex flex-col  ">
                <div className="flex justify-end mt-4 ">
                  <ProductBtn title={title} variant={buttonVariant} className='cursor-pointer' />
                </div>
            </div>
        </div>
    )
}
export default ProductCard