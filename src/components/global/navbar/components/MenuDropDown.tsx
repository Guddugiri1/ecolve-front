import React from 'react'
import { motion } from 'framer-motion';
import Link from 'next/link';
import { LINEAR_GRADIENT } from '@/utils/constant';
import { TEXT_COLOR } from '..';

// Define the props type
interface MenuOption {
  label: string;
  href: string;
}

interface MenuDropDownProps {
  options: MenuOption[];
}

const MenuDropDown: React.FC<MenuDropDownProps> = ({ options }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`absolute top-[53px] left-0 w-48 ${LINEAR_GRADIENT} shadow-lg rounded-md mt-2 z-50`}
    >
      <ul className="flex flex-col p-4 space-y-3 text-black font-medium">
        {options.map((option, index) => (
          <li key={index}>
            <Link href={option.href} className={`${TEXT_COLOR}`}>{option.label}</Link>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default MenuDropDown;
