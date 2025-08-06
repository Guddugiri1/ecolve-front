"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import ContainerProvider from '@/providers/ContainerProvider';

// Data for the FAQ Section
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

// The component that renders the FAQ Section
const FoundingTeamComponent: React.FC = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        // CHANGE: Removed "bg-white" from this line.
        // The section will now use the global background color from your layout.
        <section className="py-16 md:py-24">
            <ContainerProvider>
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
            </ContainerProvider>
        </section>
    );
};

// --- Type definition for FAQ Item props ---
type FaqItemProps = {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
};

// --- Re-usable FAQ Item Sub-Component ---
// Note: This component's background is intentionally kept white to look like a card.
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

export default FoundingTeamComponent;