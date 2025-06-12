import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

interface FAQItemProps {
    question: string;
    answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`border rounded-lg mb-4 overflow-hidden transition-shadow duration-300 ${isOpen ? "shadow-lg bg-indigo-50 border-indigo-400" : "border-gray-300"
                }`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between p-5 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500"
            >
                <span className="text-lg font-semibold text-indigo-900">{question}</span>
                <FaChevronDown
                    className={`text-indigo-600 transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    size={20}
                    aria-hidden="true"
                />
            </button>

            <div
                style={{
                    maxHeight: isOpen ? "1000px" : "0",
                    opacity: isOpen ? 1 : 0,
                    transition: "max-height 0.5s ease, opacity 0.4s ease 0.1s",
                }}
                className="px-5 pb-6 text-indigo-800"
                aria-hidden={!isOpen}
            >
                <p>{answer}</p>
            </div>
        </div>
    );
};

export default FAQItem;
