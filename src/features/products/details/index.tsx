import ContainerProvider from '@/providers/ContainerProvider'
import React from 'react'
import ProductImageSlider from './components/product-image-slider'
import ProductDetailsTabs from './components/product-details-tabs'
import OutFavoritesProducts from './components/our-customer-favorites'
import Reviews from './components/product-review'

type Props = {
    slug: string
}
const ProductDetails: React.FC<Props> = ({ slug }) => {
    return (
        <ContainerProvider>
         <div className='bg-white rounded-lg shadow-md md:p-8 p-2'>
               <ProductImageSlider/>
            <ProductDetailsTabs/>
            <OutFavoritesProducts/>
            <Reviews/>
         </div>
        </ContainerProvider>
    )
}

export default ProductDetails