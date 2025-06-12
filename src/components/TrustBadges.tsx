import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Tooltip } from "react-tooltip";
import { useTranslation } from "react-i18next";

const badges = [
    {
        name: "Bar Association",
        img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=400&q=80",
        description: "Member of the National Bar Association since 1998.",
    },
    {
        name: "Top Law Firm 2024",
        img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80",
        description: "Awarded Top Law Firm for outstanding client service in 2024.",
    },
];

const shimmerAnimation = {
    animate: {
        boxShadow: [
            "0 0 10px 2px rgba(2, 30, 67, 0.7)",  // primaryBlue with 70% opacity
            "0 0 20px 6px rgba(200, 156, 49, 1)", // primaryGold full opacity
            "0 0 10px 2px rgba(2, 30, 67, 0.7)",  // primaryBlue again
        ],
        borderRadius: ["24px", "24px", "24px"],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

const TrustBadges = () => {
    const { t } = useTranslation();

    return (
        <section className="py-20 bg-primaryBlue-50">
            <h2 className="text-4xl font-extrabold text-center text-primaryBlue-900 mb-6">
                {t("trust_badges_title") || "Recognized & Trusted"}
            </h2>
            <p className="text-center text-primaryBlue-900 text-lg max-w-3xl mx-auto mb-16">
                {t("trust_badges_desp") || "Our firm is honored by respected institutions and awards that reflect our commitment to excellence."}
            </p>

            <div className="flex flex-wrap justify-center gap-12 px-4">
                {badges.map(({ name, img, description }, i) => (
                    <motion.div
                        key={name}
                        variants={shimmerAnimation}
                        initial="initial"
                        animate="animate"
                        className="w-52"
                        tabIndex={0}
                        data-tooltip-id={`tooltip-${i}`}
                        data-tooltip-content={description}
                    >
                        <Tilt
                            glareEnable={true}
                            glareMaxOpacity={0.3}
                            scale={1.05}
                            transitionSpeed={400}
                            tiltMaxAngleX={15}
                            tiltMaxAngleY={15}
                            className="bg-white rounded-3xl shadow-lg border-4 border-primaryBlue-500 cursor-pointer focus:outline-none focus:ring-4 focus:ring-primaryGold"
                        >
                            <div className="flex flex-col items-center p-6 relative">
                                <img
                                    src={img}
                                    alt={name}
                                    className="w-28 h-28 rounded-full object-cover border-4 border-primaryBlue-900 shadow-md mb-6"
                                    loading="lazy"
                                />
                                <div className="flex items-center gap-2 text-primaryBlue-900 font-semibold text-xl">
                                    <FaCheckCircle className="text-primaryGold text-2xl" aria-hidden="true" />
                                    {name}
                                </div>
                            </div>
                        </Tilt>
                    </motion.div>
                ))}
            </div>

            {/* Tooltip components */}
            <Tooltip id="tooltip-0" />
            <Tooltip id="tooltip-1" />
        </section>
    )
};

export default TrustBadges;
