import React, { useState } from "react";
import { FaRegLightbulb, FaTimesCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const faqs = [
    { q: "How much does a consultation cost?", a: "Your first consultation is free." },
    { q: "What areas of law do you practice?", a: "We cover criminal, family, and corporate law." },
    { q: "How can I schedule an appointment?", a: "You can schedule an appointment by calling us or using the contact form on our website." },
    { q: "What should I bring to my consultation?", a: "Please bring any relevant documents related to your case, including IDs and prior legal paperwork." },
    { q: "Do you offer virtual consultations?", a: "Yes, we offer virtual consultations via video call for your convenience." },
    { q: "How long does a typical case take?", a: "The duration varies depending on the case complexity. We will provide an estimate after reviewing your case." },
    { q: "What are your fees and payment options?", a: "Our fees depend on the service. We accept various payment methods including credit cards and bank transfers." },
    { q: "Is my information confidential?", a: "Absolutely. We adhere to strict confidentiality and privacy policies to protect your information." },
];

const shimmerAnimation = {
    initial: {
        boxShadow: "0 0 10px 2px rgb(255 215 49 / 0.7)", // primaryGold glow
    },
    animate: {
        boxShadow: [
            "0 0 8px 2px rgba(200, 156, 49, 0.6)",   // primaryGold-500 softer start
            "0 0 16px 4px rgba(200, 156, 49, 0.8)",  // primaryGold-500 stronger glow
            "0 0 24px 8px rgba(200, 156, 49, 0.9)",  // primaryGold-500 bright and diffused
            "0 0 32px 12px rgba(200, 156, 49, 0.7)", // primaryGold-500 spread but lighter
            "0 0 24px 8px rgba(44, 75, 134, 0.6)",   // primaryBlue-500 subtle cool tone
            "0 0 16px 4px rgba(2, 30, 67, 0.5)",     // primaryBlue-900 deep base glow
            "0 0 8px 2px rgba(200, 156, 49, 0.5)",   // Back to primaryGold-500
        ],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-extrabold mb-12 text-center flex items-center justify-center space-x-3 text-primaryGold">
                <FaRegLightbulb className="text-primaryGold" />
                <span>Frequently Asked Questions</span>
            </h2>

            <ul className="space-y-6">
                {faqs.map((faq, i) => {
                    const isOpen = i === openIndex;
                    return (
                        <li
                            key={i}
                            className={`border rounded-lg shadow-md transition-shadow duration-300 ${isOpen
                                    ? "shadow-primaryGold/50 bg-primaryBlue-50"
                                    : "shadow-primaryBlue-200 bg-white"
                                }`}
                        >
                            <button
                                onClick={() => toggle(i)}
                                aria-expanded={isOpen}
                                className="w-full flex justify-between items-center p-6 focus:outline-none focus-visible:ring focus-visible:ring-primaryGold"
                            >
                                <span className="text-lg font-semibold text-primaryBlue-900">{faq.q}</span>
                                <motion.div
                                    variants={shimmerAnimation}
                                    initial="initial"
                                    animate={isOpen ? "animate" : "initial"} // Keep glow if open
                                    whileHover={!isOpen ? "animate" : undefined} // Hover shimmer only if closed
                                    className="inline-block rounded-full text-primaryGold cursor-pointer"
                                >
                                    {isOpen ? <FaTimesCircle size={20} /> : <FaRegLightbulb size={20} />}
                                </motion.div>
                            </button>

                            <div
                                style={{
                                    maxHeight: isOpen ? "1000px" : "0",
                                    transition: "max-height 0.5s ease",
                                }}
                                className="px-6 overflow-hidden text-primaryBlue-800"
                            >
                                <p className="py-4">{faq.a}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </main>
    );
};

export default FAQ;
