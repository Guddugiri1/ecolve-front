import CommonHeaderSection from '@/components/tempalte/CommonHeaderSection'
import React from 'react'
import headerImages from '@/assets/products/plates.webp'
import ProductListing from './components/product-listing'

const ProductsPage = () => {
  return (
    <>
      <CommonHeaderSection image={headerImages}/>
      <ProductListing />
    </>
  )
}

export default ProductsPage