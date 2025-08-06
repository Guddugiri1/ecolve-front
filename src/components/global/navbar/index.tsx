'use client';
import { ABOUT_MENU_DROPDOWN, LINEAR_GRADIENT, SHOP_MENU_DROPDOWN } from '@/utils/constant';
import { AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { FiHeart, FiPackage, FiSearch, FiUser } from 'react-icons/fi';
import { IoMdMenu } from "react-icons/io";

import { MdKeyboardArrowDown } from 'react-icons/md';
import logo from '../../../assets/logo.png';
import CartDrawer from '../CustomSideBar';
import MenuDropDown from './components/MenuDropDown';
import MobileDrawer from './MobileMenu';
import { Badge } from '@/components/ui/badge';
import { CartBadge } from '../CardBadge';
import useAuthStore from '@/stores/useAuthStore';

export const TEXT_COLOR = 'text-[#000000] ';
const Navbar: React.FC = () => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const {userInfo}=useAuthStore()
  const isLoggedIn=userInfo?.user_id

  // Reusable Constants
  const TEXT_SIZE = 'text-[16px]';
  const TEXT_HOVER_COLOR = 'text-accent';
  const NAV_LINK_CLASSES = `hidden lg:flex space-x-8 font-medium ${TEXT_COLOR} ${TEXT_SIZE} relative`;
  const ICON_WRAPPER = 'flex flex-col items-center text-xs gap-1';
  const ICON_SIZE = 24;

  const navItems = [
    {
      label: "Search",
      icon: <FiSearch size={ICON_SIZE} className={`${TEXT_COLOR}`} />,
      visibleOn: "all",
      href: '#',
    },
    {
      label: "Account",
      icon: <FiUser size={ICON_SIZE} className={`${TEXT_COLOR}`} />,
      visibleOn: "lg",
      href: isLoggedIn ? '/profile' : '/login', // Conditional redirection
    },
    // {
    //   label: "Wishlist",
    //   icon: <FiHeart size={ICON_SIZE} className={`${TEXT_COLOR}`} />,
    //   visibleOn: "lg",

    // },
    {
      label: "Track Order",
      icon: <FiPackage size={ICON_SIZE} className={`${TEXT_COLOR}`} />,
      visibleOn: "lg",
      href: '/track-orders',
    },
  ];

  // Logo
  const logoSection = (
    <Link href="/" className="flex items-center">
      <Image src={logo} alt="Logo" width={150} height={60} className="h-16 object-contain" />
    </Link>
  );

  // Shop Dropdown
  const shopDropdown = (
    <div
      className="relative group"
      onMouseEnter={() => setIsShopOpen(true)}
      onMouseLeave={() => setIsShopOpen(false)}
    >
      <Link href="/product" className="flex items-center gap-1">
        SHOP <MdKeyboardArrowDown size={16} />
      </Link>
      <AnimatePresence>
        {isShopOpen && <MenuDropDown options={SHOP_MENU_DROPDOWN} key={'shop'} />}
      </AnimatePresence>
    </div>
  );

  // About Dropdown
  const aboutDropdown = (
    <div
      className="relative group"
      onMouseEnter={() => setIsAboutOpen(true)}
      onMouseLeave={() => setIsAboutOpen(false)}
    >
      <Link href="/our-mission" className="flex items-center gap-1">
        ABOUT US <MdKeyboardArrowDown size={16} />
      </Link>
      <AnimatePresence>
        {isAboutOpen && <MenuDropDown options={ABOUT_MENU_DROPDOWN} key={'about'} />}
      </AnimatePresence>
    </div>
  );

  return (
    <nav className={`${LINEAR_GRADIENT} shadow-md sticky top-0  py-2 md:py-4 z-[100]`}>
      <div className="container mx-auto max-w-7xl flex items-center justify-between px-4 relative">
        {/* Logo */}
        {logoSection}

        {/* Navigation Links (Desktop) */}
        <div className={NAV_LINK_CLASSES}>
          {shopDropdown}
          {aboutDropdown}
          <Link href="/contact">BULK INQUIRY</Link>
        </div>

        {/* Icons Section */}
        <div className="flex items-center space-x-6 cursor-pointer">
          {navItems.map((item, index) => (
            <Link href={item.href} key={index} className={`flex items-center ${item.visibleOn === "lg" ? "hidden lg:flex" : "flex"}`}>
              <div
                key={index}
                className={`${item.visibleOn === "lg" ? "hidden lg:flex" : "flex"} ${ICON_WRAPPER}`}
              >
                {item.icon}
                <span className={item.visibleOn === "lg" ? ` ${TEXT_COLOR}` : `hidden lg:flex ${TEXT_COLOR}`}>{item.label}</span>
              </div>
            </Link>
          ))}


          <CartBadge />

          <div
            className="flex items-center cursor-pointer lg:hidden"
            onClick={() => setIsDrawerOpen(true)}
          >
            <div className={`${ICON_WRAPPER}`}>
              <IoMdMenu size={ICON_SIZE} className={`${TEXT_COLOR}`} />
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isDrawerOpen && <MobileDrawer setIsDrawerOpen={setIsDrawerOpen} />}
      </div>
    </nav>
  );
};

export default Navbar;
