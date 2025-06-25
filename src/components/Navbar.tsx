import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import CustomSelect from "./CustomSelect"; // Make sure this path is correct

const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/expertise", label: "Expertise" },
    { to: "/professionals", label: "Professionals" },
    { to: "/publication", label: "Publication" },
    { to: "/contact", label: "Contact" },
    // { to: "/faq", label: "FAQ" },
];

// const languages = [
//     { value: "en", label: "English" },
//     { value: "jp", label: "日本語" },
//     { value: "my", label: "မြန်မာ" },
// ];

const pageTitles: Record<string, string> = {
    "/": "Home - K & A Legal Alliance",
    "/about": "About Us - K & A Legal Alliance",
    "/expertise": "Expertises - K & A Legal Alliance",
    "/professionals": "Professional - K & A Legal Alliance",
    "/publication": "Publication - K & A Legal Alliance",
    "/contact": "Contact - K & A Legal Alliance",
};

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    // const { i18n } = useTranslation();
    // const currentLanguage = i18n.language || "en";
    // const [selectedLang, setSelectedLang] = useState(currentLanguage);

    const location = useLocation();
    useEffect(() => {
        document.title = pageTitles[location.pathname] || "K & A Legal Alliance";
    }, [location.pathname]);

    // const changeLanguage = (code: string) => {
    //     setSelectedLang(code);
    //     i18n.changeLanguage(code);
    // };

    return (
        <nav className="bg-primaryBlue-900 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex justify-between items-center h-20">
                    {/* Firm Name */}
                    <NavLink
                        to="/"
                        className="text-2xl font-serif font-bold text-primaryGold tracking-wide"
                        onClick={() => setMenuOpen(false)}
                    >
                        <img
                            src="/images/logo-kna.png"
                            alt="K & A Legal Alliance"
                            className="w-24 h-20 object-cover transform transition-transform duration-500 hover:scale-105"
                        />
                    </NavLink>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-8 font-medium text-primaryGold">
                        {navLinks.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    `py-2 rounded-md transition-colors duration-200 ${isActive
                                        ? "border-b-2 border-primaryGold font-semibold"
                                        : "hover:text-primaryGold"
                                    }`
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                            </NavLink>
                        ))}

                        {/* Desktop Language Selector */}
                        {/* <CustomSelect
                            options={languages}
                            selected={selectedLang}
                            onChange={changeLanguage}
                            placeholder={"English"}
                            // className="text-primaryGold"
                        /> */}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="lg:hidden flex items-center space-x-4 text-primaryGold">
                        {/* Mobile Language Selector */}
                        {/* <CustomSelect
                            options={languages}
                            selected={selectedLang}
                            onChange={changeLanguage}
                            placeholder={"English"}
                            // className="text-primaryGold"
                        /> */}

                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={menuOpen}
                            className="p-2 rounded-md text-primaryGold hover:text-primaryGold/80 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primaryGold"
                        >
                            {menuOpen ? (
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="lg:hidden bg-primaryBlue shadow-md border-t border-primaryGold">
                    <div className="px-6 pt-4 pb-6 space-y-4 font-medium text-primaryGold">
                        {navLinks.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    `block px-3 py-2 rounded-md transition-colors duration-200 ${isActive
                                        ? "border-l-4 border-primaryGold font-semibold"
                                        : "hover:text-primaryGold"
                                    }`
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
