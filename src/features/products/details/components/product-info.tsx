"use client"
import React, { useState } from 'react'
import { FaMinus, FaPlus, FaShareAlt, FaStar } from 'react-icons/fa'
import { COUNTS } from '../constants'
import { formatPrice } from '@/utils/commonFunction'

const ProductInformationSection = () => {
      const [quantity, setQuantity] = useState(1);
  const [selectedCount, setSelectedCount] = useState(100);

  

  const handleQuantityChange = (change: number) => {
    setQuantity((prev) => Math.max(1, prev + change));
  };
    return (
        <div className="md:w-1/2 md:pl-6 mt-6 md:mt-0">
            <h1 className="text-2xl font-bold text-gray-800">
                10 Inch Round Compost Plates
            </h1>
            <div className="flex items-center mt-2">
                <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, idx) => (
                        <FaStar key={idx} className="w-5 h-5" />
                    ))}
                </div>
                <span className="ml-2 text-gray-600">4.7 (46)</span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-center">
                <span className="text-2xl font-semibold text-gray-800">{formatPrice(23.99)}</span>
                <span className="ml-2 text-lg text-gray-500 line-through">{formatPrice(29.79)}</span>
                <span className="ml-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                    SALE
                </span>
            </div>

            {/* Count Selection */}
            <div className="mt-6">
                <h3 className="text-gray-700 font-medium">Count</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                    {COUNTS.map((count) => (
                        <button
                            key={count}
                            onClick={() => setSelectedCount(count)}
                            className={`px-4 py-2 rounded-lg border ${selectedCount === count
                                    ? 'bg-accent text-white border-accent'
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                                } transition-colors`}
                        >
                            {count}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center">
                <h3 className="text-gray-700 font-medium mr-4">Quantity</h3>
                <div className="flex items-center border rounded-lg">
                    <button
                        onClick={() => handleQuantityChange(-1)}
                        className="p-2 text-gray-600 hover:text-gray-800"
                    >
                        <FaMinus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-2 text-gray-800">{quantity}</span>
                    <button
                        onClick={() => handleQuantityChange(1)}
                        className="p-2 text-gray-600 hover:text-gray-800"
                    >
                        <FaPlus className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button className="mt-6 w-full bg-accent text-white font-semibold py-3 rounded-lg hover:bg-accent cursor-pointer transition-colors">
                Add to Cart
            </button>

            {/* Share Button */}
            <div className="mt-4 flex items-center justify-center ">
                <button className="flex items-center text-gray-600 hover:text-gray-800 cursor-pointer">
                    <FaShareAlt className="w-4 h-4 mr-2" />
                    Share
                </button>
            </div>
        </div>
    )
}

export default ProductInformationSection