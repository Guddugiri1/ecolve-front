import { ABOUT_DROPDOWN_MENUS, ABOUT_NAV_LINKS, CONTACT_US_NAV_LINKS, SHOP_NAV_LINKS, shopLinks } from '@/utils/constant';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';

const NavLinks = () => {
  return (
    <ul className="hidden md:flex space-x-6 items-center pl-4">
      {/* Shop */}
      <li className="relative group">
        <div className="flex items-center px-3 py-2 rounded hover:bg-gray-100 cursor-pointer transition-colors">
          {SHOP_NAV_LINKS.label} <FiChevronDown className="ml-1 transition-transform group-hover:rotate-180" />
        </div>
        <div className="absolute left-0 top-full w-4xl bg-white shadow-2xl p-6 rounded-xl mt-2 hidden group-hover:flex z-50">
          <div className="grid grid-cols-4 gap-16">
            {shopLinks.map((category, idx) => (
              <ShopDropdown key={idx} categories={category} />
            ))}
          </div>
        </div>
      </li>


      {/* About */}
      <li className="relative group">
        <button
          className="flex items-center px-3 py-2 rounded hover:bg-gray-100 transition-colors"
        >
          {ABOUT_NAV_LINKS.label} <FiChevronDown className="ml-1 transition-transform group-hover:rotate-180" />
        </button>
        <ul className="absolute left-0 mt-2 w-48 bg-white shadow-xl rounded-lg p-2 hidden group-hover:block z-50">
          {ABOUT_DROPDOWN_MENUS.map((menu, idx) => (
            <li key={idx}>
              <Link
                href={menu.href}
                className="block px-4 py-2 hover:bg-gray-100 rounded transition"
              >
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>

      {/* Contact */}
      <li>
        <Link
          href={CONTACT_US_NAV_LINKS.href}
          className="px-3 py-2 rounded hover:bg-gray-100 transition-colors"
        >
          {CONTACT_US_NAV_LINKS.label}
        </Link>
      </li>
    </ul>
  );
};

export default NavLinks;

export const NavLink = ({
  href,
  label,
}: {
  href: string;
  label: string;
}) => {
  return (
    <li key={href}>
      <Link
        href={href}
        className="block py-1 text-gray-600 hover:text-blue-600 transition"
      >
        {label}
      </Link>
    </li>
  );
};

const ShopDropdown = ({ categories }: { categories: any }) => {
  return (
    <div className="flex flex-col">
      <h4 className="font-semibold mb-2 text-gray-800">{categories?.category}</h4>
      <ul>
        {categories.links.map((link: any, linkIdx: number) => (
          <NavLink key={linkIdx} href={link.href} label={link.label} />
        ))}
      </ul>
    </div>
  );
};
