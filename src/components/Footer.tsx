import React from "react";
import { FaEnvelope, FaFacebookF, FaFileContract, FaMapMarkerAlt, FaPhoneAlt, FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
    return (
        <footer className="bg-primaryBlue-900 text-white py-12 px-6 sm:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-primaryGold">Contact Us</h3>
                    <address className="not-italic space-y-4 text-primaryGold">
                        <p className="flex items-center space-x-3">
                            <FaMapMarkerAlt className="text-primaryGold" />
                            <a
                                href="https://www.google.com/maps/place/Junction+City/@16.7790125,96.151744,17z/data=!3m1!4b1!4m6!3m5!1s0x30c1ec821e07a833:0xdde741e3cd511209!8m2!3d16.7790074!4d96.1543189!16s%2Fg%2F11cn33pqhp?entry=ttu"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                Junction City, 123 Main Street, City, Country
                            </a>
                        </p>
                        <p className="flex items-center space-x-3">
                            <FaPhoneAlt className="text-primaryGold" />
                            <a href="tel:+1234567890" className="hover:underline">
                                +1 (234) 567-890
                            </a>
                        </p>
                        <p className="flex items-center space-x-3">
                            <FaEnvelope className="text-primaryGold" />
                            <a href="mailto:info@kalawfirm.com" className="hover:underline">
                                info@kna-lawfirm.com
                            </a>
                        </p>
                        <p className="flex items-center space-x-3 mt-4">
                            <FaFacebookF className="text-primaryGold" />
                            <a
                                href="https://www.facebook.com/yourpage"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                            >
                                K&amp;A Law Firm
                            </a>
                        </p>
                    </address>
                </div>

                {/* Legal Links */}
                <div className="flex flex-col">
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
                </div>

                {/* Copyright */}
                <div className="flex items-center justify-center md:justify-end text-primaryGold text-sm">
                    &copy; {new Date().getFullYear()} K&amp;A Law Firm. All rights reserved.
                </div>
            </div>

            <div className="mt-10 border-t border-primaryBlue-800 pt-6 text-center text-primaryBlue-400 text-xs select-none">
                Designed by @ndreas
            </div>
        </footer>
    );
};

export default Footer;
