import React from "react";

const timelineEvents = [
    {
        year: "1998",
        title: "Founded",
        desc: "K&A Law Firm was established with a vision to deliver personalized legal services.",
    },
    {
        year: "2005",
        title: "Growth & Expansion",
        desc: "Expanded practice areas to include corporate and family law, growing our client base significantly.",
    },
    {
        year: "2015",
        title: "Innovative Solutions",
        desc: "Adopted cutting-edge legal technology to enhance client communication and case management.",
    },
    {
        year: "2024",
        title: "Today",
        desc: "Continuing to provide trusted, innovative legal services with a client-first philosophy.",
    },
];

const About: React.FC = () => (
    <main className="max-w-5xl mx-auto py-16 px-6 sm:px-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
            <h1 className="text-5xl font-extrabold text-primaryBlue-900 mb-4">
                About K&amp;A Law Firm
            </h1>
            <p className="text-xl text-primaryBlue-700 max-w-3xl mx-auto">
                Trusted legal advisors delivering excellence, integrity, and results since 1998.
            </p>
        </section>

        {/* Firm Overview */}
        <section className="mb-16 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-primaryBlue-900">Who We Are</h2>
            <p className="text-primaryBlue-700 text-lg leading-relaxed">
                K&amp;A Law Firm is a full-service legal practice committed to delivering expert counsel and personalized service. With decades of experience across multiple practice areas, we pride ourselves on integrity, innovation, and client success.
            </p>
        </section>

        {/* Mission, Vision & Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 text-center">
            <div className="bg-primaryBlue-50 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-primaryBlue-900 mb-3">Our Mission</h2>
                <p className="text-primaryBlue-700">
                    To provide client-focused legal solutions with compassion, professionalism, and unwavering commitment.
                </p>
            </div>
            <div className="bg-primaryBlue-50 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-primaryBlue-900 mb-3">Our Vision</h2>
                <p className="text-primaryBlue-700">
                    To be the leading law firm recognized for integrity, innovation, and exceptional client service.
                </p>
            </div>
            <div className="bg-primaryBlue-50 p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-primaryBlue-900 mb-3">Our Values</h2>
                <ul className="list-disc list-inside text-primaryBlue-700 text-left max-w-xs mx-auto">
                    <li>Integrity & Ethics</li>
                    <li>Client-Centered Approach</li>
                    <li>Excellence & Innovation</li>
                    <li>Respect & Compassion</li>
                    <li>Continuous Learning</li>
                </ul>
            </div>
        </section>

        {/* Practice Areas */}
        <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">Our Practice Areas</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-primaryBlue-700">
                <div className="bg-primaryBlue-50 p-6 rounded-lg shadow-md">
                    <h3 className="font-semibold mb-2 text-primaryBlue-900">Corporate Law</h3>
                    <p>Advising businesses on formation, contracts, compliance, mergers, and acquisitions.</p>
                </div>
                <div className="bg-primaryBlue-50 p-6 rounded-lg shadow-md">
                    <h3 className="font-semibold mb-2 text-primaryBlue-900">Family Law</h3>
                    <p>Compassionate guidance on divorce, child custody, adoption, and related matters.</p>
                </div>
                <div className="bg-primaryBlue-50 p-6 rounded-lg shadow-md">
                    <h3 className="font-semibold mb-2 text-primaryBlue-900">Criminal Defense</h3>
                    <p>Protecting your rights with aggressive and strategic defense representation.</p>
                </div>
            </div>
        </section>

        {/* History Timeline */}
        <section className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">Our Journey</h2>
            <ol className="relative max-w-4xl mx-auto">
                {timelineEvents.map(({ year, title, desc }, index) => (
                    <li key={year} className="mb-10 ml-6 relative">
                        {/* Year badge */}
                        <span className="absolute -left-8 top-0 flex h-8 w-8 px-8 items-center justify-center rounded-xl bg-primaryGold ring-8 ring-white text-white font-bold text-sm select-none">
                            {year}
                        </span>

                        {/* Vertical line segment except last item */}
                        {index !== timelineEvents.length - 1 && (
                            <span className="absolute left-0 top-10 h-full border-l border-primaryGold-300"></span>
                        )}

                        {/* Content */}
                        <h3 className="text-lg font-semibold text-primaryBlue-900 pl-10">{title}</h3>
                        <p className="text-primaryBlue-700 pl-10">{desc}</p>
                    </li>
                ))}
            </ol>
        </section>

        {/* Accreditations & Awards */}
        <section className="mb-16 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-primaryBlue-900">Accreditations & Awards</h2>
            <p className="text-primaryBlue-700 mb-4">
                Proud members of the State Bar Association, Accredited Mediators, and recipients of the Excellence in Legal Service Award 2023.
            </p>
        </section>

        {/* Client Testimonials */}
        <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">Client Testimonials</h2>
            <div className="space-y-8">
                <blockquote className="border-l-4 border-primaryGold pl-6 italic text-primaryBlue-700">
                    "K&A Law Firm handled my case with professionalism and care. Their expertise made all the difference."
                    <footer className="mt-2 font-semibold">- Sarah M.</footer>
                </blockquote>
                <blockquote className="border-l-4 border-primaryGold pl-6 italic text-primaryBlue-700">
                    "Highly recommend for anyone needing trustworthy and effective legal counsel."
                    <footer className="mt-2 font-semibold">- Michael T.</footer>
                </blockquote>
            </div>
        </section>

        {/* Call to Action */}
        <section className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4 text-primaryBlue-900">Ready to Discuss Your Case?</h2>
            <p className="mb-6 text-primaryBlue-700">
                Contact K&amp;A Law Firm today for a confidential consultation.
            </p>
            <a
                href="/contact"
                className="inline-block bg-primaryGold text-primaryBlue-900 px-8 py-3 rounded-lg font-semibold hover:bg-primaryGold-700 transition"
            >
                Get in Touch
            </a>
        </section>
    </main>
);

export default About;
