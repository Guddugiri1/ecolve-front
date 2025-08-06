import React from 'react';
import { MdOutlineProductionQuantityLimits } from "react-icons/md";

const OrderIcon = ({ className }: any) => {
  return (
    <MdOutlineProductionQuantityLimits 
      className={`h-6 w-6 mx-2 text-gray-600 hover:text-blue-500 cursor-pointer transition ${className}`} 
      aria-label="Orders"
    />
  );
}

export default OrderIcon;
