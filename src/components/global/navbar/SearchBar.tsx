'use client';
import { FiSearch } from 'react-icons/fi';
import { Input } from '@/components/ui/input';

export default function SearchBar({ setIsSearchOpen }: any) {
  return (
    <>
      {/* Mobile Search Button */}
      <button
        className="md:hidden p-2 hover:bg-gray-200 rounded-full transition"
        onClick={() => setIsSearchOpen(true)}
        aria-label="Open search"
      >
        <FiSearch className="h-5 w-5" />
      </button>

      {/* Desktop Search Input */}
      <div className="hidden md:block">
        <div className="relative">
          <Input
            placeholder="Search products..."
            className="rounded-full bg-white pl-10 pr-4 py-2 w-64 border focus:ring-2 focus:ring-blue-400"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>
    </>
  );
}
