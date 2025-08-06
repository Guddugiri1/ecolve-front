// components/HotCupsBanner.tsx
import Image from "next/image";
import desktopBanner from "../../../public/home/Palm-leaf-collection.webp";
import mobileBanner from "../../../public/home/Palm-leaf-collection-mobile.webp";

export default function PalmLeafBanner() {
    return (
        <section className="relative w-full overflow-hidden mb-10">
            {/* Desktop Background */}
            <div className="hidden md:block relative w-full h-auto">
                <Image
                    src={desktopBanner}
                    alt="Hot Cups Desktop Banner"
                    className="w-full h-auto object-cover"
                // priority
                />
            </div>

            {/* Mobile Background */}
            <div className="block md:hidden relative w-full h-auto">
                <Image
                    src={mobileBanner}
                    alt="Hot Cups Mobile Banner"
                    className="w-full h-auto object-cover"
                    priority
                />
            </div>

            {/* Content Layer */}
            {/* 
      <div className="absolute inset-0 flex flex-col items-start justify-center px-6 md:px-24 z-10 text-white">
        <h2 className="text-2xl md:text-4xl font-semibold mb-4">
          <span className="italic text-emerald-800">Sip some hot coffee from our</span><br />
          <span className="text-orange-600 font-bold">BESTSELLING HOT CUPS.</span>
        </h2>
        <p className="text-emerald-800 font-bold text-lg md:text-2xl mb-6">
          Savor sustainability with every single sip!
        </p>
        <a
          href="/products/hot-cups"
          className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded-full shadow-md transition"
        >
          SHOP NOW
        </a>
      </div> 
      */}
        </section>
    );
}
