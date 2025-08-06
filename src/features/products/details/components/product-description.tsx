import React from 'react'
import { PRODUCT_DESCRIPTION } from '../constants'

const ProductDescriptionTab = () => {
  return (
    <div className='!p-3' dangerouslySetInnerHTML={{__html:PRODUCT_DESCRIPTION}}></div>
  )
}

export default ProductDescriptionTab