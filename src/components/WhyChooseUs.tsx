import { FaHandshake, FaShieldAlt, FaClock, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";

const points = [
    {
        icon: <FaShieldAlt />,
        title: "Trusted Expertise",
        desc: "Decades of proven success and legal knowledge.",
    },
    {
        icon: <FaHandshake />,
        title: "Client Commitment",
        desc: "Personalized service tailored to your needs.",
    },
    {
        icon: <FaClock />,
        title: "Responsive Support",
        desc: "We’re available when you need us most.",
    },
    {
        icon: <FaUsers />,
        title: "Experienced Team",
        desc: "A diverse group of skilled legal professionals.",
    },
];

const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            staggerChildren: 0.2,
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const WhyChooseUs = () => (
    <section className="py-20 bg-blue-900 text-white text-center px-6">
        <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-extrabold mb-16 text-gold drop-shadow-lg"
        >
            Why Choose Us
        </motion.h2>

        <motion.div
            className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {points.map(({ icon, title, desc }) => (
                <motion.div
                    key={title}
                    variants={itemVariants}
                    tabIndex={0}
                    className="bg-gradient-to-tr from-blue-800 via-blue-700 to-blue-900 rounded-2xl p-10 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-gold"
                    aria-label={title}
                >
                    <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-gold to-yellow-400 flex items-center justify-center mb-6 shadow-lg text-blue-900 text-4xl">
                        {icon}
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                    <p className="text-yellow-200 leading-relaxed">{desc}</p>
                </motion.div>
            ))}
        </motion.div>
    </section>
);

export default WhyChooseUs;
