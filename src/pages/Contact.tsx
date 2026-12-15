import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Contact: React.FC = () => {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [submitted, setSubmitted] = useState(false);

    // Validate all fields; returns true if valid
    const validate = () => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Invalid email address";
        }
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^\+?[\d\s\-()]{7,}$/i.test(formData.phone)) {
            newErrors.phone = "Invalid phone number";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });

        // Clear error for this field on change
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);

        if (!validate()) return;

        setLoading(true);

        toast.promise(
            emailjs.send(
                "service_e6nu6uk",
                "template_n6dcjsk",
                formData,
                "xyDqAWIFcxP4cjkON"
            ),
            // new Promise((resolve) => {
            //     setTimeout(() => {
            //         resolve('Success');
            //     }, 1500);
            // }),
            {
                loading: "Sending message...",
                success: <b>Message sent successfully!</b>,
                error: <b>Failed to send message. Please try again.</b>,
            }
        ).then(() => {
            setLoading(false);
            setFormData({ name: "", email: "", phone: "", message: "" });
            setErrors({});
            setSubmitted(false);
        }).catch((error) => {
            setLoading(false);
            console.error(error);
        });

    };

    return (
        <main className="max-w-3xl mx-auto py-16 px-6 sm:px-12 bg-gradient-to-br from-primaryGold-50 via-white/30 to-primaryBlue-50 rounded-lg">
            <Toaster position="top-center" />
            <h2 className="text-4xl font-extrabold mb-10 text-center text-primaryBlue-900">
                <Link
                    to="/contact"
                    aria-label="See Full Team"
                >
                    {t('Contact_Us')}
                </Link>
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="block mb-2 font-medium text-primaryBlue-700"
                    >
                        {t('Your_Name')}
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        // placeholder="Mg Mg"
                        className={`w-full rounded-md border px-4 py-3 text-primaryBlue-900 placeholder-primaryBlue-300 focus:outline-none focus:ring-2 transition ${errors.name && submitted
                            ? "border-primaryGold focus:ring-primaryGold"
                            : "border-primaryBlue-200 focus:ring-primaryBlue-500"
                            }`}
                        aria-invalid={!!(errors.name && submitted)}
                        aria-describedby="name-error"
                    />
                    {errors.name && submitted && (
                        <p
                            id="name-error"
                            className="mt-1 text-sm text-primaryGold flex items-center"
                            role="alert"
                        >
                            &#9888;&nbsp;{errors.name}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="block mb-2 font-medium text-primaryBlue-700"
                    >
                        {t('Your_Email')}
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        // placeholder="mgmg@gmail.com"
                        className={`w-full rounded-md border px-4 py-3 text-primaryBlue-900 placeholder-primaryBlue-300 focus:outline-none focus:ring-2 transition ${errors.email && submitted
                            ? "border-primaryGold focus:ring-primaryGold"
                            : "border-primaryBlue-200 focus:ring-primaryBlue-500"
                            }`}
                        aria-invalid={!!(errors.email && submitted)}
                        aria-describedby="email-error"
                    />
                    {errors.email && submitted && (
                        <p
                            id="email-error"
                            className="mt-1 text-sm text-primaryGold flex items-center"
                            role="alert"
                        >
                            &#9888;&nbsp;{errors.email}
                        </p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label
                        htmlFor="phone"
                        className="block mb-2 font-medium text-primaryBlue-700"
                    >
                        {t('Phone_Number')}
                    </label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        // placeholder="+95 9 123456789"
                        className={`w-full rounded-md border px-4 py-3 text-primaryBlue-900 placeholder-primaryBlue-300 focus:outline-none focus:ring-2 transition ${errors.phone && submitted
                            ? "border-primaryGold focus:ring-primaryGold"
                            : "border-primaryBlue-200 focus:ring-primaryBlue-500"
                            }`}
                        aria-invalid={!!(errors.phone && submitted)}
                        aria-describedby="phone-error"
                    />
                    {errors.phone && submitted && (
                        <p
                            id="phone-error"
                            className="mt-1 text-sm text-primaryGold flex items-center"
                            role="alert"
                        >
                            &#9888;&nbsp;{errors.phone}
                        </p>
                    )}
                </div>

                {/* Message */}
                <div>
                    <label
                        htmlFor="message"
                        className="block mb-2 font-medium text-primaryBlue-700"
                    >
                        {t('Your_Message')}
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        // placeholder="Write your message here..."
                        className={`w-full rounded-md border px-4 py-3 text-primaryBlue-900 placeholder-primaryBlue-300 focus:outline-none focus:ring-2 transition resize-none ${errors.message && submitted
                            ? "border-primaryGold focus:ring-primaryGold"
                            : "border-primaryBlue-200 focus:ring-primaryBlue-500"
                            }`}
                        aria-invalid={!!(errors.message && submitted)}
                        aria-describedby="message-error"
                    />
                    {errors.message && submitted && (
                        <p
                            id="message-error"
                            className="mt-1 text-sm text-primaryGold flex items-center"
                            role="alert"
                        >
                            &#9888;&nbsp;{errors.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className={`w-full bg-primaryGold text-primaryBlue-900 font-semibold py-3 rounded-md shadow focus:outline-none focus:ring-2 focus:ring-primaryGold transition ${loading ? "opacity-50 cursor-not-allowed" : "hover:bg-primaryGold-700"}`}
                >
                    {loading ? t('Sending') : t('Send_Message')}
                </button>
            </form>
        </main>
    );
};

export default Contact;
