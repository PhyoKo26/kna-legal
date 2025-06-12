const TermsAndConditions: React.FC = () => {
    return (
        <main className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Terms &amp; Conditions</h2>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Introduction</h3>
                <p className="text-gray-700 mb-2">
                    Welcome to K&amp;A Law Firm. These Terms and Conditions ("Terms") govern your use of our website and legal services. By accessing or using our services, you agree to comply with and be bound by these Terms. If you do not agree, please do not use our services.
                </p>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">User Responsibilities</h3>
                <p className="text-gray-700 mb-2">
                    You agree to use our website and services lawfully and ethically. You must not:
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>Provide false or misleading information</li>
                    <li>Use the site for unlawful purposes</li>
                    <li>Interfere with or disrupt the website’s operation</li>
                    <li>Violate any applicable laws or regulations</li>
                </ul>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Intellectual Property</h3>
                <p className="text-gray-700">
                    All content on this website, including text, graphics, logos, and software, is the property of K&amp;A Law Firm or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.
                </p>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Limitation of Liability</h3>
                <p className="text-gray-700">
                    K&amp;A Law Firm provides services on an "as is" basis and makes no warranties regarding the accuracy or completeness of information. We are not liable for any damages arising from your use of our website or services, to the fullest extent permitted by law.
                </p>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Termination</h3>
                <p className="text-gray-700">
                    We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users.
                </p>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Governing Law</h3>
                <p className="text-gray-700">
                    These Terms are governed by and construed in accordance with the laws of [Your Jurisdiction]. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in [Your Jurisdiction].
                </p>
            </section>

            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Changes to Terms</h3>
                <p className="text-gray-700">
                    We may update these Terms from time to time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the new Terms.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Contact Information</h3>
                <p className="text-gray-700">
                    If you have any questions about these Terms, please contact us at:
                </p>
                <p className="text-gray-700">
                    K&amp;A Law Firm<br />
                    123 Main Street, City, Country<br />
                    Email: info@kalawfirm.com<br />
                    Phone: (123) 456-7890
                </p>
            </section>
        </main>
    );
};

export default TermsAndConditions;
