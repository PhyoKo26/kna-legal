import React, { useState, useRef, useEffect } from "react";

interface Option {
    value: string;
    label: string;
}

interface CustomSelectProps {
    options: Option[];
    selected: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
    options,
    selected,
    onChange,
    placeholder = "Select an option",
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedOption = options.find((opt) => opt.value === selected);

    return (
        <div className="relative inline-block" ref={dropdownRef}>
            {/* Selected value button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-2 border border-primaryGold rounded-md bg-primaryBlue-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-primaryGold text-primaryGold"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span>{selectedOption ? selectedOption.label : placeholder}</span>
                <svg
                    className={`w-5 h-5 ml-2 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown menu */}
            {isOpen && (
                <ul
                    tabIndex={-1}
                    role="listbox"
                    className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-primaryBlue-900 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-50 focus:outline-none"
                >
                    {options.map(({ value, label }) => (
                        <li
                            key={value}
                            role="option"
                            aria-selected={selected === value}
                            tabIndex={0}
                            onClick={() => {
                                onChange(value);
                                setIsOpen(false);
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    onChange(value);
                                    setIsOpen(false);
                                }
                            }}
                            className={`cursor-pointer select-none relative py-3 px-4 hover:bg-primaryGold-900 hover:text-primaryBlue-900 ${selected === value
                                    ? "bg-primaryGold text-primaryBlue-900 font-semibold"
                                    : "text-primaryGold"
                                }`}
                            style={{ lineHeight: "20px" }}
                        >
                            {label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CustomSelect;
