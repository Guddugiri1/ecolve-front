import React from 'react'

type Props = {
  title?: string
  className?: string
}

const SectionTitle: React.FC<Props> = ({ title, className }) => {
  return (
    <h2 className={`text-3xl px-[2px] font-bold text-center mb-10 bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-transparent bg-clip-text ${className}`}>
      {title ? title : "Your Sustainable Partner"}
    </h2>
  )
}

export default SectionTitle