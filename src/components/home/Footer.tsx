"use client";
// Unused imports were removed for cleanliness
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import logo from "../../assets/logo.png";
import Link from "next/link";
import { LINEAR_GRADIENT } from "@/utils/constant";


// Footer configuration object
const FOOTER_CONFIG = {
  logo: {
    src: logo,
    alt: "Logo",
    width: 150,
    height: 50,
  },
  tagline: "Made from plants, Made for all",
  socialIcons: [
    { icon: FaFacebookF, link: "https://www.facebook.com/" },
    { icon: FaInstagram, link: "https://www.instagram.com/" },
    { icon: FaLinkedinIn, link: "https://in.linkedin.com/" },
    { icon: FaYoutube, link: "https://www.youtube.com/" },
  ],
  menus: [
    {
      title: "SHOP",
      items: [
        { label: "Plates", link: "/product" },
        { label: "Bowls", link: "/product" },
        { label: "Cutlery", link: "/product" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "Our Mission", link: "/our-mission" },
        { label: "Sustainability Blog", link: "/blogs" },
        { label: "Contact Us", link: "/contact" },

      ],
    },
    {
      title: "Account",
      items: [
        { label: "Log In", link: "/login" },
        { label: "Sign Up", link: "/signin" },
        { label: "My Cart", link: "/track-orders" },
        { label: "Bulk Inquiry", link: "/contact" },

      ],
    },
    {
      title: "Help & Info",
      items: [
        { label: "Shipping Policy", link: "/shipping-policy" },
        { label: "Privacy Policy", link: "/privacy-policy" },
        { label: "Returns & Refunds", link: "/returns-refunds" },
        { label: "Terms of Service", link: "/terms-of-service" },

      ],
    },
  ],
  subscribe: {
    title: "Subscribe to our emails",
    placeholder: "Email",
  },
  bottom: {
    securePaymentText: "🔒 Secure Payments",
    companyName: "ECOLVE HOME PRIVATE LIMITED",
  },
};


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Assuming a dark background is used where white text is needed.
    // The main text color is set on the parent element.
    <footer className={`${LINEAR_GRADIENT} text-black py-10`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
        {/* Column 1: Logo, Tagline, Social, Subscribe */}
        <div className="flex flex-col space-y-6 lg:col-span-2">
          <Image
            src={FOOTER_CONFIG.logo.src}
            alt={FOOTER_CONFIG.logo.alt}
            width={FOOTER_CONFIG.logo.width}
            height={FOOTER_CONFIG.logo.height}
            className="mb-2"
          />
          <p className="text-lg font-semibold">{FOOTER_CONFIG.tagline}</p>
          <div className="flex space-x-4">
            {FOOTER_CONFIG.socialIcons.map((social, index) => (
              <Link
                key={index}
                href={social.link}
                className="bg-black text-white p-2 rounded-full cursor-pointer hover:scale-105 transition"
              >
                <social.icon size={18} />
              </Link>
            ))}
          </div>
          <div className="space-y-2 pt-2">
            <p className="font-bold">{FOOTER_CONFIG.subscribe.title}</p>
            <div className="flex border border-black p-2 rounded-md">
              <input
                type="email"
                placeholder={FOOTER_CONFIG.subscribe.placeholder}
                className="bg-transparent outline-none flex-grow text-black placeholder-black"
              />
            </div>
          </div>
        </div>

        {/* Menu Columns */}
        {FOOTER_CONFIG.menus.map((menu, index) => (
          <div key={index} className="flex flex-col space-y-4">
            <h3 className="font-bold">{menu.title}</h3>
            <ul className="space-y-2 text-black font-normal text-[16px]">
              {menu.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Link href={item.link} className="hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Part - UPDATED SECTION */}
      <div className="mt-12 border-t border-white/20 pt-8">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 space-y-4 md:space-y-0">

          {/* Payments - Text color set to white */}
          <span className="text-white flex items-center gap-2 text-sm">
            {FOOTER_CONFIG.bottom.securePaymentText}
          </span>

          {/* Copyright & Credit - Text color set to white and credit added */}
          <div className="text-sm text-white text-center md:text-right">
            <span>
              © {currentYear}, {FOOTER_CONFIG.bottom.companyName}
            </span>
            <span className="block sm:inline sm:ml-2 mt-1 sm:mt-0">
              @Designed by{' '}
              <a
                href="https://www.urlwebwala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-300 font-medium"
              >
                Urlwebwala
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}