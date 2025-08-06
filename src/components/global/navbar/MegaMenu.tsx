// import React from 'react'

// const MegaMenu = () => {
//     return (
//         <div
//             className="relative group"
//             onMouseEnter={() => setIsShopOpen(true)}
//             onMouseLeave={() => setIsShopOpen(false)}
//         >
//             <Link href="/" className="flex items-center gap-1">
//                 SHOP
//                 <MdKeyboardArrowDown size={16} className="text-gray-500" />
//             </Link>

//             {/* Mega Menu */}
//             <AnimatePresence>
//                 {isShopOpen && (
//                     <motion.div
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -20 }}
//                         transition={{ duration: 0.3, ease: 'easeOut' }}
//                         className="fixed top-[97px] left-1/2 transform -translate-x-1/2 w-[700px] lg:w-[1000px] bg-[#f2fff4] p-8 shadow-lg grid grid-cols-5 gap-8 z-50 rounded-md"
//                     >
//                         {/* Tableware */}
//                         <div>
//                             <h4 className="font-bold mb-4">TABLEWARE</h4>
//                             <ul className="space-y-2 text-md">
//                                 <li><Link href="/">Plates</Link></li>
//                                 <li><Link href="/">Bowls</Link></li>
//                                 <li><Link href="/">Cutlery</Link></li>
//                                 <li><Link href="/">Paper Napkins</Link></li>
//                                 <li><Link href="/">Shop All Tableware</Link></li>
//                             </ul>
//                         </div>

//                         {/* Drinkware */}
//                         <div>
//                             <h4 className="font-bold mb-4">DRINKWARE</h4>
//                             <ul className="space-y-2 text-md">
//                                 <li><Link href="/">Hot Cups</Link></li>
//                                 <li><Link href="/">Cold Cups</Link></li>
//                                 <li><Link href="/">Ripple Cups</Link></li>
//                                 <li><Link href="/">Straws</Link></li>
//                                 <li><Link href="/">Drinkware</Link></li>
//                             </ul>
//                         </div>

//                         {/* Kitchenware */}
//                         <div>
//                             <h4 className="font-bold mb-4">KITCHENWARE</h4>
//                             <ul className="space-y-2 text-md">
//                                 <li><Link href="/">Drawer Organiser</Link></li>
//                                 <li><Link href="/">Clamshells</Link></li>
//                                 <li><Link href="/">Resealable Bags</Link></li>
//                                 <li><Link href="/">Paper Towels</Link></li>
//                                 <li><Link href="/">Cutting Boards</Link></li>
//                                 <li><Link href="/">Bamboo Spatulas</Link></li>
//                                 <li><Link href="/">Bamboo Trays</Link></li>
//                                 <li><Link href="/">Compost Bags</Link></li>
//                                 <li><Link href="/">Shop All Kitchen Essentials</Link></li>
//                             </ul>
//                         </div>

//                         {/* Personal Care */}
//                         <div>
//                             <h4 className="font-bold mb-4">PERSONAL CARE</h4>
//                             <ul className="space-y-2 text-md">
//                                 <li><Link href="/">Facial Tissues</Link></li>
//                                 <li><Link href="/">Toilet Paper</Link></li>
//                                 <li><Link href="/">Baby Wipes</Link></li>
//                                 <li><Link href="/">Flushable Wipes</Link></li>
//                                 <li><Link href="/">Cleaning Wipes</Link></li>
//                                 <li><Link href="/">Shop All Personal Care</Link></li>
//                             </ul>
//                         </div>

//                         {/* Shop All */}
//                         <div className="flex flex-col gap-6 justify-center items-center">
//                             <Image src={shopImage} height={100} width={100} alt="Shop" className="w-100" />
//                             <Link href="/" className="bg-green-700 text-white px-6 py-3 rounded-full text-center">
//                                 Shop Now
//                             </Link>
//                         </div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     )
// }

// export default MegaMenu