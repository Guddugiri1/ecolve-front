"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, Leaf, ShieldCheck, Users, Globe } from "lucide-react";

import whyImage from "../../../public/home/why.png";

const faqData = [
  {
    question: "Q1: Are your products microwave and freezer safe?",
    answer:
      "Yes, our products are designed to withstand both microwave heating and freezer storage.",
  },
  {
    question: "Q2: What materials are used in your products?",
    answer:
      "We utilize natural materials such as sugarcane bagasse and areca palm leaves, ensuring our products are 100% biodegradable and compostable.",
  },
  {
    question: "Q3: Can I place a bulk order for events or my business?",
    answer:
      "Absolutely! We cater to bulk orders and offer customization options to meet your specific needs.",
  },
  {
    question: "Q4: How should I dispose of used products?",
    answer:
      "Our products can be composted in home or industrial composting facilities. They decompose naturally, enriching the soil.",
  },
  {
    question: "Q5: Do you offer product customization?",
    answer:
      "Yes, we provide customization services, including branding and specific design requirements.",
  },
];

const whyChooseFeatures = [
  {
    icon: Leaf,
    text: "Eco-Conscious Manufacturing: Utilizing materials like sugarcane bagasse and areca palm leaves."
  },
  {
    icon: ShieldCheck,
    text: "Quality Assurance: Rigorous testing to ensure product durability and safety."
  },
  {
    icon: Users,
    text: "Customer-Centric Approach: Tailored solutions to meet specific client requirements."
  },
  {
    icon: Globe,
    text: "Community Engagement: Active participation in environmental awareness and sustainability initiatives."
  }
];

export default function WhyEcoSoul() {
  return (
    <>
      <section className="bg-gradient-to-b from-[#FFE8D6] to-[#FFD1A9] py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-800">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-b from-[#13d3ff] to-[#0099CC] text-transparent bg-clip-text">
              Why Choose Ecolve Industries?
            </h2>

            <ul className="space-y-4 text-lg">
              {whyChooseFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <feature.icon className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>

          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden"
          >
            <Image
              src={whyImage}
              alt="Illustration of eco-friendly practices"
              fill
              className="object-contain"
            />
          </motion.div>

        </div>
      </section>
      <FaqSection />
    </>
  );
}

function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl px-[2px] font-bold text-center bg-gradient-to-b from-[#99FFF6] to-[#0099CC] text-transparent bg-clip-text">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-lg text-gray-800 mt-4 mb-12">
          Here are some of the frequently asked questions.
        </p>
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFaq === index}
              onClick={() => setOpenFaq(openFaq === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type FaqItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
};

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 cursor-pointer group"
      onClick={onClick}
    >
      <div className="p-6 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-lg">{question}</h3>
        <div
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full 
                     bg-gradient-to-b from-[#13d3ff] to-[#0099CC]  
                     group-hover:from-[#FEB16D] group-hover:to-[#F47C3F] 
                     transition-all duration-300"
        >
          {isOpen ? (
            <Minus className="w-5 h-5 text-white" />
          ) : (
            <Plus className="w-5 h-5 text-white" />
          )}
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-gray-600">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}