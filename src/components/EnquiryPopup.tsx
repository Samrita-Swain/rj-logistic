
"use client";

import { useEffect, useState } from "react";

export default function EnquiryPopup() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const hasSeenPopup = localStorage.getItem("rj_popup_seen");

        if (hasSeenPopup === "true") return;

        const timer = setTimeout(() => {
            setIsOpen(true);
            localStorage.setItem("rj_popup_seen", "true");
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => {
        setIsOpen(false);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Thank you! Your enquiry has been submitted.");
        e.currentTarget.reset();
        closePopup();
    };

    if (!isOpen) return null;

    return (
        <div className="rj-popup-overlay" onClick={closePopup}>
            <div
                className="rj-popup-container"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="rj-popup-close"
                    onClick={closePopup}
                    aria-label="Close"
                >
                    &times;
                </button>

                <div className="rj-popup-content">
                    <div className="rj-popup-left">
                        <span className="rj-popup-tag">
                            RJ LOGISTICS
                        </span>

                        <h2>
                            Let's Move Your Business Forward.
                        </h2>

                        <p>
                            Looking for reliable logistics and transportation
                            solutions? Tell us your requirements and let's
                            connect.
                        </p>

                        <div className="rj-popup-highlight">
                            <span>01</span>
                            <div>
                                <h4>Reliable Transportation</h4>
                                <p>Dependable logistics solutions.</p>
                            </div>
                        </div>

                        <div className="rj-popup-highlight">
                            <span>02</span>
                            <div>
                                <h4>Dedicated Support</h4>
                                <p>We are here to assist your business.</p>
                            </div>
                        </div>
                    </div>

                    <div className="rj-popup-right">
                        <div className="rj-popup-heading">
                            <span>GET IN TOUCH</span>
                            <h3>Send Us An Enquiry</h3>
                            <p>Fill in your details below.</p>
                        </div>

                        <form
                            className="rj-popup-form"
                            onSubmit={handleSubmit}
                        >
                            <div className="rj-popup-field">
                                <label htmlFor="popup-name">Full Name</label>
                                <input
                                    id="popup-name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="rj-popup-field">
                                <label htmlFor="popup-phone">Phone Number</label>
                                <input
                                    id="popup-phone"
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    pattern="[+]?[0-9\s()-]{7,20}"
                                    required
                                />
                            </div>

                            <div className="rj-popup-field">
                                <label htmlFor="popup-email">Email Address</label>
                                <input
                                    id="popup-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    required
                                />
                            </div>

                            <div className="rj-popup-field">
                                <label htmlFor="popup-requirement">
                                    Your Requirement
                                </label>
                                <textarea
                                    id="popup-requirement"
                                    name="requirement"
                                    rows={3}
                                    placeholder="Tell us about your requirement..."
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="rj-popup-submit"
                            >
                                Submit Enquiry <span>→</span>
                            </button>
                        </form>

                        <p className="rj-popup-note">
                            Our team will be happy to assist you.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
