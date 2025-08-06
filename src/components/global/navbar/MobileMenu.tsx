'use client';
import { LINEAR_GRADIENT } from '@/utils/constant';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FiPackage, FiUser, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { RxCross2 } from 'react-icons/rx';

// Configuration Constants
const CONFIG = {
  DRAWER_WIDTH: 'w-72', // Slightly wider for better content fit
  BACKGROUND: LINEAR_GRADIENT, // Clean white background for better contrast
  SHADOW: 'shadow-2xl',
  PADDING: 'p-6',
  BORDER_RADIUS: '',
  ANIMATION_DURATION: 0.4,
  Z_INDEX: 'z-50',
};

// Text Styles
const TEXT_STYLES = {
  CATEGORY_TITLE: {
    FONT_SIZE: 'text-xl',
    FONT_WEIGHT: 'font-semibold',
    COLOR: 'text-gray-900',
  },
  CATEGORY_ITEM: {
    FONT_SIZE: 'text-base',
    FONT_WEIGHT: 'font-medium',
    COLOR: 'text-gray-700',
    HOVER_COLOR: 'hover:text-teal-600',
    ACTIVE_COLOR: 'active:text-teal-700',
  },
  NAV_LINK: {
    FONT_SIZE: 'text-base',
    FONT_WEIGHT: 'font-medium',
    COLOR: 'text-gray-700',
    HOVER_COLOR: 'hover:text-teal-600',
    ACTIVE_COLOR: 'active:text-teal-700',
  },
  ICON_SIZE: 24,
  CLOSE_BUTTON_SIZE: 'text-3xl',
};

// Navigation Categories
const CATEGORIES = [
  {
    title: 'Tableware',
    items: ['Plates', 'Bowls', 'Cutlery'],
  },
];

// Navigation Links
const NAV_LINKS = [
  { href: '/our-mission', label: 'About Us' },
  { href: '/contact', label: 'Bulk Inquiry' },
];

// Footer Links
const FOOTER_LINKS = [
  { href: '/profile', label: 'Account', icon: FiUser },
  { href: '/track-orders', label: 'Track Order', icon: FiPackage },
];

const MobileDrawer = ({ setIsDrawerOpen }: { setIsDrawerOpen: (open: boolean) => void }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const router = useRouter();

  const handleShopNow = () => {
    setIsDrawerOpen(false);
    router.push('/product');
  };

  const toggleCategory = (category: string) => {
    setActiveCategory(activeCategory === category ? null : category);
  };

  return (
    <motion.div
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{ duration: CONFIG.ANIMATION_DURATION, ease: 'easeInOut' }}
      className={`${CONFIG.DRAWER_WIDTH} h-full ${CONFIG.BACKGROUND} ${CONFIG.SHADOW} ${CONFIG.PADDING} ${CONFIG.BORDER_RADIUS} ${CONFIG.Z_INDEX} fixed top-0 left-0 flex flex-col overflow-y-auto`}
      role="dialog"
      aria-label="Mobile navigation menu"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Menu</h2>
        <button
          className={`${TEXT_STYLES.CLOSE_BUTTON_SIZE} text-gray-600 hover:text-gray-900 transition-colors duration-200`}
          onClick={() => setIsDrawerOpen(false)}
          aria-label="Close menu"
        >
          <RxCross2 />
        </button>
      </div>

      {/* Shop Section */}
      <div className="mb-8">
        <h3 className={`${TEXT_STYLES.CATEGORY_TITLE.FONT_SIZE} ${TEXT_STYLES.CATEGORY_TITLE.FONT_WEIGHT} ${TEXT_STYLES.CATEGORY_TITLE.COLOR} mb-4`}>
          Shop
        </h3>

        {/* Categories */}
        {CATEGORIES.map((category) => (
          <div key={category.title} className="mb-4">
            <button
              onClick={() => toggleCategory(category.title)}
              className={`flex items-center justify-between w-full ${TEXT_STYLES.CATEGORY_ITEM.FONT_SIZE} ${TEXT_STYLES.CATEGORY_ITEM.FONT_WEIGHT} ${TEXT_STYLES.CATEGORY_ITEM.COLOR} py-2 transition-colors duration-200`}
              aria-expanded={activeCategory === category.title}
              aria-controls={`category-${category.title}`}
            >
              <span>{category.title}</span>
              {activeCategory === category.title ? (
                <FiChevronUp size={TEXT_STYLES.ICON_SIZE} />
              ) : (
                <FiChevronDown size={TEXT_STYLES.ICON_SIZE} />
              )}
            </button>

            <AnimatePresence>
              {activeCategory === category.title && (
                <motion.div
                  id={`category-${category.title}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex flex-col pl-4 mt-2 space-y-2"
                >
                  {category.items.map((item) => (
                    <Link
                      key={item}
                      href="/product"
                      onClick={() => setIsDrawerOpen(false)}
                      className={`${TEXT_STYLES.CATEGORY_ITEM.FONT_SIZE} ${TEXT_STYLES.CATEGORY_ITEM.FONT_WEIGHT} ${TEXT_STYLES.CATEGORY_ITEM.COLOR} ${TEXT_STYLES.CATEGORY_ITEM.HOVER_COLOR} ${TEXT_STYLES.CATEGORY_ITEM.ACTIVE_COLOR} transition-colors duration-200`}
                    >
                      {item}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col space-y-4 mb-8">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsDrawerOpen(false)}
            className={`${TEXT_STYLES.NAV_LINK.FONT_SIZE} ${TEXT_STYLES.NAV_LINK.FONT_WEIGHT} ${TEXT_STYLES.NAV_LINK.COLOR} ${TEXT_STYLES.NAV_LINK.HOVER_COLOR} ${TEXT_STYLES.NAV_LINK.ACTIVE_COLOR} py-2 transition-colors duration-200`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Footer Links */}
      <div className="border-t border-gray-200 pt-6 mt-auto flex flex-col space-y-4">
        {FOOTER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsDrawerOpen(false)}
            className={`flex items-center gap-3 ${TEXT_STYLES.NAV_LINK.FONT_SIZE} ${TEXT_STYLES.NAV_LINK.FONT_WEIGHT} ${TEXT_STYLES.NAV_LINK.COLOR} ${TEXT_STYLES.NAV_LINK.HOVER_COLOR} ${TEXT_STYLES.NAV_LINK.ACTIVE_COLOR} py-2 transition-colors duration-200`}
          >
            <link.icon size={TEXT_STYLES.ICON_SIZE} />
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};

export default MobileDrawer;