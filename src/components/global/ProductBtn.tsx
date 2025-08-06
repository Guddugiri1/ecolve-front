// import React, { CSSProperties } from 'react'

// const ProductBtn = ({ title,className }: { title: string ,className?:string}) => {
//   return (
//     <button
//       className={`bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-[#ffff] w-full cursor-pointer font-bold text-sm xl:text-lg p-2 rounded-full !hover:bg-orange-500 active:scale-95 transition-transform transform ${className}`}
//     >
//       {title}
//     </button>
//   )
// }

// export default ProductBtn

import React from 'react'

type ButtonVariant = 'primary' | 'secondary'

interface ProductBtnProps {
  title: string
  variant?: ButtonVariant
  className?: string
  onClick?: () => void
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-gradient-to-b from-[#FEB16D] to-[#F47C3F] text-white',  // secondary: 'bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-white',
  secondary: 'bg-gradient-to-b from-[#13d3ff] to-[#0099CC] text-white',
}

const ProductBtn: React.FC<ProductBtnProps> = ({
  title,
  variant = 'primary',
  className,
  onClick,
}) => {
  const baseClasses =
    'w-full cursor-pointer font-bold text-sm xl:text-lg p-2 rounded-full transition-transform transform active:scale-95'
  const hoverClasses = 'hover:brightness-110'

  return (
    <button onClick={onClick} className={`${variantStyles[variant]} ${baseClasses} ${hoverClasses} ${className}`}>
      {title}
    </button>
  )
}

export default ProductBtn
