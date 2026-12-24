
"use client";

import { SyntheticEvent, useEffect, useState } from "react";

export default function EnquiryPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const popupShown = localStorage.getItem("rjEnquiryPopupShown");

        if (popupShown) return;

        const timer = setTimeout(() => {
            setIsOpen(true);
            localStorage.setItem("rjEnquiryPopupShown", "true");
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    const closePopup = () => {
        setIsOpen(false);
    };

    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        setSuccess(true);

        e.currentTarget.reset();

        setTimeout(() => {
            setIsOpen(false);
            setSuccess(false);
        }, 2500);
    };

    if (!isOpen) return null;

    return (
        <div className="rj-enquiry-overlay" onClick={closePopup}>
            <div
                className="rj-enquiry-popup"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="rj-enquiry-close"
                    onClick={closePopup}
                >
                    &times;
                </button>

                <div className="rj-enquiry-header">
                    <span className="rj-enquiry-label">
                        RJ LOGISTICS
                    </span>

                    <h2>Let's Discuss Your Requirement</h2>

                    <p>
                        Tell us about your requirements. Our team would be
                        happy to assist you.
                    </p>
                </div>

                {success ? (
                    <div className="rj-enquiry-success">
                        <div className="rj-success-icon">✓</div>
                        <h3>Thank You!</h3>
                        <p>Your enquiry has been submitted successfully.</p>
                    </div>
                ) : (
                    <form
                        className="rj-enquiry-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="rj-form-group">
                            <label>Your Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="rj-form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter your phone number"
                                pattern="[+]?[0-9\s()-]{7,20}"
                                required
                            />
                        </div>

                        <div className="rj-form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                required
                            />
                        </div>

                        <div className="rj-form-group">
                            <label>Your Requirement</label>
                            <textarea
                                name="requirement"
                                placeholder="Tell us about your requirement..."
                                rows={3}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="rj-enquiry-submit"
                        >
                            Submit Enquiry <span>→</span>
                        </button>
                    </form>
                )}

                <div className="rj-enquiry-footer">
                    RJ Logistics | Reliable Transportation Solutions
                </div>
            </div>
        </div>
    );
}
