// components/ProductCategories.tsx
import Image from "next/image";
import tableware from "../../../public/home/products/categories/1.jpg";
import drinkware from "../../../public/home/products/categories/2.jpg";
import kitchenware from "../../../public/home/products/categories/3.jpg";
import personalcare from "../../../public/home/products/categories/4.jpg";
import Link from "next/link";
import SectionTitle from "../global/SectionTitle";
import ProductBtn from "../global/ProductBtn";

const categories = [
  {
    title: "TABLEWARE",
    image: tableware,
    link: "/products/tableware",
  },
  {
    title: "DRINKWARE",
    image: drinkware,
    link: "/products/drinkware",
  },
  {
    title: "KITCHENWARE",
    image: kitchenware,
    link: "/products/kitchenware",
  },
  {
    title: "PERSONAL CARE",
    image: personalcare,
    link: "/products/personalcare",
  },
];

export default function ProductCategories() {
  return (
    <section className="w-full pb-10 bg-background">
      <div className="text-center mb-10 px-2 md:px-4">
        <SectionTitle title="Your Sustainable Partner" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {categories.map((category, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="relative w-full h-60 mb-4">
              <Image
                src={category.image}
                alt={category.title}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <h3 className="text-black font-bold mb-4">{category.title}</h3>
            <ProductBtn title='Shop Now' className="!p-2 " variant="primary" />
          </div>
        ))}
      </div>
    </section>
  );
}
