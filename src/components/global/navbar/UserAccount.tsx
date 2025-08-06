import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ACCOUNT_SETTING_MENU_WITHOUT_LOGIN } from '@/utils/constant'
import Link from 'next/link'
import { FiMenu, FiUser } from 'react-icons/fi'

const UserAccount = ({ isMobileMenuOpen, setIsMobileMenuOpen }: any) => {
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button 
                      className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
                      aria-label="Account menu"
                    >
                        <FiUser className="h-6 w-6" />
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="mt-2 p-2 rounded-md shadow-md">
                    {ACCOUNT_SETTING_MENU_WITHOUT_LOGIN.map((item, index) => (
                        <DropdownMenuItem key={index} asChild>
                            <Link href={item.href}>
                                {item.label}
                            </Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden ml-2 p-2 hover:bg-gray-200 rounded-full transition"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
            >
                <FiMenu className="h-6 w-6" />
            </button>
        </>
    )
}

export default UserAccount;
