"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import image1 from "../../../public/home/promises/image1.svg";
import image2 from "../../../public/home/promises/image2.svg";
import image3 from "../../../public/home/promises/image3.svg";
import image4 from "../../../public/home/promises/image4.svg";
import image5 from "../../../public/home/promises/image5.svg";
import image6 from "../../../public/home/promises/image6.svg";
import SectionTitle from "../global/SectionTitle";

export default function SustainablePromises() {
  const promises = [
    {
      title: "COMPOSTABLE",
      description: "Our home essentials are certified compostable. They can easily be broken down within 90-180 days.",
      icon: image1,
    },
    {
      title: "CERTIFIED",
      description: "We've made sure to go the extra mile to get all our products certified for sustainability.",
      icon: image2,
    },
    {
      title: "NON TOXIC",
      description: "Planet-safe? Yes! But also health-safe! All our products are non-toxic and free from chemicals.",
      icon: image3,
    },
    {
      title: "DURABLE",
      description: "While sustainability is our motto, we make sure not to compromise on quality.",
      icon: image4,
    },
    {
      title: "TREE - FREE",
      description: "With reliance on natural materials like sugarcane and palm leaves, our products are tree-free.",
      icon: image5,
    },
    {
      title: "PLASTIC - FREE",
      description: "Our entire range of home essentials has absolutely 0% plastic.",
      icon: image6,
    },
  ];

  return (
    <section className="bg-background pb-10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <SectionTitle title="Our Sustainable Promises" />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {promises.map((promise, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:-translate-y-2"
            >
              <div className="w-16 h-16 relative mb-6 transform transition duration-300 hover:scale-110 hover:rotate-6">
                <Image
                  src={promise.icon}
                  alt={promise.title}
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-bold text-black mb-4">{promise.title}</h3>
              <p className="text-gray-600 text-sm">{promise.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
