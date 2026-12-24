
"use client";

import React, { useState, useEffect, useRef } from "react";
import AboutTwoImg1 from "@/assets/images/resources/rj-01.png";
import FadeInAdvanced from "@/components/elements/FadeInAdvanced";
import Image from "next/image";
import TextAnimation from "@/components/elements/TextAnimation";

import {
  TrendingUp,
  ShieldCheck,
  Zap,
  GraduationCap,
  HeartPulse,
  Users,
} from "lucide-react";

const Career: React.FC = () => {

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        education: "",
    });

    const [resume, setResume] = useState<File | null>(null);

    const careerRef = useRef<HTMLDivElement>(null);

    // Scroll Animation
    useEffect(() => {
        const section = careerRef.current;
        if (!section) return;

        const elements = section.querySelectorAll<HTMLElement>(
            [
                ".about-one__left",
                ".about-one__right",
                ".section-title",
                ".about-one__text",
                ".about-one__right > div",
                ".about-one__btn-and-author-box",
                ".rj-block-heading",
                ".rj-industry-card",
            ].join(",")
        );

        elements.forEach((element) => {
            element.classList.add("career-reveal");
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("career-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    // Handle Form Inputs
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle Resume Upload
    const handleResumeChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedExtensions = ["pdf", "doc", "docx"];
        const extension = file.name.split(".").pop()?.toLowerCase();

        if (!extension || !allowedExtensions.includes(extension)) {
            setErrorMessage(
                "Only PDF, DOC and DOCX files are allowed."
            );
            e.target.value = "";
            setResume(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setErrorMessage("Resume size must be less than 5 MB.");
            e.target.value = "";
            setResume(null);
            return;
        }

        setErrorMessage("");
        setResume(file);
    };

    // Handle Application Submission
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!resume) {
            setErrorMessage("Please upload your resume.");
            return;
        }

        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const data = new FormData();

            data.append("fullName", formData.fullName.trim());
            data.append("email", formData.email.trim());
            data.append("phone", formData.phone.trim());
            data.append("education", formData.education.trim());
            data.append("resume", resume);

            const response = await fetch(
                "/api/career-application",
                {
                    method: "POST",
                    body: data,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Something went wrong."
                );
            }

            setIsFormOpen(false);
            setIsSuccessOpen(true);

            setFormData({
                fullName: "",
                email: "",
                phone: "",
                education: "",
            });

            setResume(null);

        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to submit your application. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const industries = [
        {
            icon: TrendingUp,
            title: "Professional Growth",
            description: "We offer continuous learning and mentorship opportunities to help you climb the professional ladder.",
        },
        {
            icon: ShieldCheck,
            title: "Stability & Security",
            description: "With over a decade of consistent growth, we offer long-term stability and structured career paths.",
        },
        {
            icon: Zap,
            title: "Hands-On Experience",
            description: "Be part of real-time logistics operations and decision-making that shape the supply chain industry.",
        },
        {
            icon: GraduationCap,
            title: "Skill Development",
            description: "Get trained in tools, technologies, and processes used across modern logistics and fleet management.",
        },
        {
            icon: HeartPulse,
            title: "Employee Wellness",
            description: "We prioritize employee safety, well-being, and provide access to health benefits and support programs.",
        },
        {
            icon: Users,
            title: "Collaborative Culture",
            description: "Work in a respectful, team-first environment that values innovation, trust, and open communication.",
        },
    ];

    return (
        <div ref={careerRef} className="career-page-wrapper">

            {/* ABOUT / CAREER INTRO */}

            <section className="about-one" id="about">
                <div className="container">
                    <div className="row">

                        <div className="col-xl-6">
                            <div className="about-one__left">

                                <FadeInAdvanced
                                    variant={"slideInLeft"}
                                    delay={100}
                                    duration={2500}
                                >
                                    <div className="about-one__img">
                                        <Image
                                            src={AboutTwoImg1}
                                            width={350}
                                            height={430}
                                            alt="RJ Logistic Career"
                                            style={{
                                                objectFit: "cover",
                                            }}
                                        />
                                    </div>
                                </FadeInAdvanced>

                            </div>
                        </div>

                        <div className="col-xl-6">
                            <div className="about-one__right">

                                <div className="section-title text-left sec-title-animation animation-style2">

                                    <div className="section-title__tagline-box">
                                        <h6 className="section-title__tagline">
                                            Grow with Us
                                        </h6>
                                    </div>

                                    <h3 className="section-title__title">
                                        Join Our Team at <br />
                                        <span>RJ Logistic Pvt. Ltd.</span>
                                    </h3>

                                </div>

                                <p
                                    className="about-one__text"
                                    style={{ marginBottom: "20px" }}
                                >
                                    At RJ Logistic Pvt. Ltd., we believe that
                                    our people are our greatest asset. We are
                                    a dynamic and growing logistics company
                                    committed to providing efficient and
                                    innovative supply chain solutions across
                                    the globe.
                                </p>

                                <div>
                                    <span
                                        className="section-title__tagline"
                                        style={{ marginBottom: "10px" }}
                                    >
                                        How to Apply?
                                    </span>

                                    Send your resume to{" "}
                                    <b>
                                        <a href="mailto:rj@rjlogistic.com">
                                            rj@rjlogistic.com
                                        </a>
                                    </b>{" "}
                                    or apply using the form.
                                </div>

                                <div className="about-one__btn-and-author-box">

                                    <div className="about-one__btn-box">
                                        <button
                                            type="button"
                                            className="thm-btn career-apply-btn"
                                            onClick={() => {
                                                setErrorMessage("");
                                                setIsFormOpen(true);
                                            }}
                                        >
                                            Apply Now
                                            <span>
                                                <i className="icon-right-arrow"></i>
                                            </span>
                                        </button>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* OUR CULTURE */}

            <section className="about-one" id="about">
                <div className="container">

                    <div className="section-title text-center sec-title-animation animation-style1">

                        <h3 className="section-title__title" style={{ marginBottom: "20px" }}>
                            Our
                            <span> Culture</span>?
                        </h3>

                        <p>
                            At RJ Logistic, we believe in teamwork, innovation, and continuous learning. We foster a work environment that encourages open communication, trust, and mutual respect.
                            <br />
                            We value people who are passionate about logistics, tech-savvy, and driven to make a real impact.
                        </p>

                    </div>

                </div>
            </section>

            {/* FUTURE WITH RJ LOGISTIC */}

            <section>
                <div className="container">

                    <div className="rj-industries-section rj-services-section">

                        <div className="rj-block-heading">
                            <div>

                                <div className="section-title__tagline-box">
                                    <h6 className="section-title__tagline">
                                        BUILDING BRIGHTER FUTURES
                                    </h6>
                                </div>

                                <h3 className="section-title__title">
                                    Your Future with
                                    <span> RJ Logistic</span>
                                </h3>

                                <p>
                                    When you join RJ Logistic Pvt. Ltd., you invest in a brighter, stable, and skill-enhancing future.
                                </p>

                            </div>
                        </div>

                        <div className="rj-future-grid">

                            {industries.map((industry, index) => {
                                const Icon = industry.icon;

                                return (
                                    <div className="rj-industry-card" key={industry.title}>

                                        <span className="rj-industry-index">
                                            0{index + 1}
                                        </span>

                                        <div className="rj-industry-icon">
                                            <Icon size={27} strokeWidth={1.7} />
                                        </div>

                                        <h4>{industry.title}</h4>

                                        <p>{industry.description}</p>

                                        <div className="rj-industry-line" />

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>
            </section>

            {/* CAREER APPLICATION FORM POPUP */}

            {isFormOpen && (
                <div
                    className="career-modal-overlay career-popup-animate"
                    onClick={() => {
                        if (!isSubmitting) {
                            setIsFormOpen(false);
                        }
                    }}
                >
                    <div
                        className="career-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="career-modal-title"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            type="button"
                            className="career-modal-close"
                            onClick={() => setIsFormOpen(false)}
                            disabled={isSubmitting}
                            aria-label="Close application form"
                        >
                            &times;
                        </button>

                        <div className="career-modal-header">

                            <span className="career-modal-tag">
                                CAREER OPPORTUNITY
                            </span>

                            <h3 id="career-modal-title">
                                Apply for a Position
                            </h3>

                            <p>
                                Take the next step in your career with
                                RJ Logistic Pvt. Ltd.
                            </p>

                        </div>

                        <form
                            className="career-application-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="career-form-grid">

                                <div className="career-form-group">
                                    <label htmlFor="career-fullName">
                                        Full Name <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="career-fullName"
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        required
                                        maxLength={100}
                                    />
                                </div>

                                <div className="career-form-group">
                                    <label htmlFor="career-email">
                                        Email Address <span>*</span>
                                    </label>

                                    <input
                                        type="email"
                                        id="career-email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        maxLength={254}
                                    />
                                </div>

                                <div className="career-form-group">
                                    <label htmlFor="career-phone">
                                        Phone Number <span>*</span>
                                    </label>

                                    <input
                                        type="tel"
                                        id="career-phone"
                                        name="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        minLength={7}
                                        maxLength={20}
                                    />
                                </div>

                                <div className="career-form-group">
                                    <label htmlFor="career-education">
                                        Education Details <span>*</span>
                                    </label>

                                    <input
                                        type="text"
                                        id="career-education"
                                        name="education"
                                        placeholder="Enter your qualification"
                                        value={formData.education}
                                        onChange={handleInputChange}
                                        required
                                        maxLength={200}
                                    />
                                </div>

                                <div className="career-form-group career-upload-group">

                                    <label htmlFor="career-resume">
                                        Upload Resume <span>*</span>
                                    </label>

                                    <div className="career-upload-box">

                                        <input
                                            type="file"
                                            id="career-resume"
                                            name="resume"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleResumeChange}
                                            required
                                        />

                                        <div className="career-upload-content">

                                            <i className="icon-download"></i>

                                            <div>
                                                <strong>
                                                    {resume
                                                        ? resume.name
                                                        : "Choose Your Resume"}
                                                </strong>

                                                <p>
                                                    PDF, DOC or DOCX
                                                    (Maximum 5 MB)
                                                </p>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                            </div>

                            {errorMessage && (
                                <div
                                    className="career-form-error"
                                    role="alert"
                                >
                                    {errorMessage}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="career-submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? "Submitting Application..."
                                    : "Submit Application"}

                                {!isSubmitting && (
                                    <i className="icon-right-arrow"></i>
                                )}
                            </button>

                            <p className="career-form-note">
                                Your information will be kept confidential
                                and used only for recruitment purposes.
                            </p>

                        </form>

                    </div>
                </div>
            )}

            {/* APPLICATION SUCCESS POPUP */}

            {isSuccessOpen && (
                <div className="career-modal-overlay career-popup-animate">

                    <div
                        className="career-success-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="career-success-title"
                    >

                        <button
                            type="button"
                            className="career-modal-close"
                            onClick={() => setIsSuccessOpen(false)}
                            aria-label="Close success message"
                        >
                            &times;
                        </button>

                        <div className="career-success-icon">
                            <i className="icon-check"></i>
                        </div>

                        <h3 id="career-success-title">
                            Application Submitted!
                        </h3>

                        <p>
                            Thank you for your interest in joining
                            RJ Logistic Pvt. Ltd. Your application
                            has been submitted successfully. Our HR
                            team will review your profile and contact
                            you if your qualifications match our
                            requirements.
                        </p>

                        <button
                            type="button"
                            className="career-submit-btn"
                            onClick={() => setIsSuccessOpen(false)}
                        >
                            Done
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Career;
