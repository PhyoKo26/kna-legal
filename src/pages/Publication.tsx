// UnderDevelopment.tsx
import React from 'react';
import { FaTools } from 'react-icons/fa'; // FontAwesome tools icon
import { Link } from 'react-router-dom';

const UnderDevelopment: React.FC = () => {
    return (
        <div className="flex flex-col justify-center items-center px-4 py-20 bg-gray-50">
            <FaTools className="text-yellow-500 text-7xl mb-6 animate-pulse" />

            <h1 className="text-6xl sm:text-7xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent animate-bounce">
                Under Development
            </h1>

            <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-700 text-center max-w-xl">
                We are working hard to bring you this feature soon. Stay tuned!
            </h2>

            <Link
                to="/"
                className="inline-block px-8 py-3 bg-yellow-500 text-white font-semibold rounded-md shadow-md hover:bg-yellow-600 transition"
            >
                Go Back Home
            </Link>
        </div>
    );
};

export default UnderDevelopment;
