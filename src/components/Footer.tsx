import React from "react";
import {
    FaEnvelope,
    // FaFileContract,
    FaMapMarkerAlt,
    FaPhoneAlt,
    // FaShieldAlt
} from "react-icons/fa";
// import { Link } from "react-router-dom";

const Footer: React.FC = () => {
    return (
        <footer className="bg-primaryBlue-900 text-white py-12 px-6 sm:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-primaryGold">Contact Information</h3>
                    <address className="not-italic space-y-4 text-primaryGold">
                        <p className="flex items-center space-x-3">
                            <span>
                                <FaMapMarkerAlt className="text-primaryGold" />
                            </span>
                            <a
                                href="https://maps.app.goo.gl/MhxzQ4iNbtFgAuWQ8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                Address: #403, Building F, 4th Floor, Kabar Aye Villa Housing, Kabar Aye Pagoda Road, (5) Ward, Mayangone Township, Yangon
                            </a>
                        </p>

                        <p className="flex items-center space-x-3">
                            <span>
                                <FaEnvelope className="text-primaryGold" />
                            </span>
                            <span className="flex flex-wrap space-x-3">
                                <a href="mailto:kcn@knalegalalliance.com" className="hover:underline">
                                    kcn@knalegalalliance.com
                                </a>
                                <a href="mailto:snh@knalegalalliance.com" className="hover:underline">
                                    snh@knalegalalliance.com
                                </a>
                            </span>
                        </p>
                        <p className="flex items-center space-x-3">
                            <span>
                                <FaPhoneAlt className="text-primaryGold" />
                            </span>
                            <span className="flex flex-wrap space-x-3">
                                <a href="tel:+959787855554" className="hover:underline">
                                    +95 9 787855554
                                </a>
                                <a href="tel:+959250279216" className="hover:underline">
                                    +95 9 250279216
                                </a>
                                <a href="tel:+959420182076" className="hover:underline">
                                    +95 9 420182076
                                </a>
                            </span>
                        </p>
                        {/* <p className="flex items-center space-x-3 mt-4">
                            <FaFacebookF className="text-primaryGold" />
                            <a
                                href="https://www.facebook.com/yourpage"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                K&amp;A Legal
                            </a>
                        </p> */}
                    </address>
                </div>

                {/* Legal Links */}
                {/* <div className="flex flex-col">
                    <h3 className="text-xl font-semibold mb-4 text-primaryGold">Legal</h3>
                    <nav className="flex flex-col space-y-3 text-primaryGold">
                        <Link
                            to="/privacy-policy"
                            className="flex items-center space-x-2 hover:text-primaryGold-800 transition-colors"
                        >
                            <FaShieldAlt />
                            <span>Privacy Policy</span>
                        </Link>
                        <Link
                            to="/terms"
                            className="flex items-center space-x-2 hover:text-primaryGold-800 transition-colors"
                        >
                            <FaFileContract />
                            <span>Terms &amp; Conditions</span>
                        </Link>
                    </nav>
                </div> */}

                {/* Copyright */}
                <div className="flex items-center justify-center md:justify-end text-primaryGold text-sm">
                    &copy; {new Date().getFullYear()} K&amp;A Legal Alliance. All rights reserved.
                </div>
            </div>

            <div className="mt-10 border-t border-primaryBlue-800 pt-6 text-center text-primaryBlue-400 text-xs select-none">
                Designed by{" "}
                <a
                    href="https://pkkm-portfolio.pages.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-primaryGold"
                >
                    @ndreas
                </a>
            </div>
        </footer>
    );
};

export default Footer;
