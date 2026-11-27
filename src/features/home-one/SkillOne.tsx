
"use client";

import Progresbar from "@/components/elements/Progressbar";
import TextAnimation from "@/components/elements/TextAnimation";
import Link from "next/link";

interface BarItem {
    id: number;
    title: string;
    value: number;
    description: string;
}

const barItem: BarItem[] = [
    {
        id: 1,
        title: "Swift & Efficient Delivery",
        value: 70,
        description:
            "We ensure fast and on-time transportation through a modern fleet, real-time tracking, and streamlined logistics operations."
    },
    {
        id: 2,
        title: "Uncompromised Safety & Trust",
        value: 80,
        description:
            "Our trained drivers, well-maintained vehicles, and insurance-backed services ensure the safe handling of every consignment."
    },
    {
        id: 3,
        title: "PAN India Network Coverage",
        value: 95,
        description:
            "Our extensive network connects major cities and remote locations across India, providing seamless transportation and last-mile delivery."
    },
];

export default function SkillOne() {
    return (
        <>
            {/* Skill One Start */}
            <section className="skill-one">
                <div className="skill-one__bg"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 col-lg-6">
                            <div className="skill-one__left">

                                <div className="section-title text-left sec-title-animation animation-style1">
                                    <div className="section-title__tagline-box">
                                        <span className="section-title__tagline-border"></span>
                                        <div className="section-title__shape-1">
                                            <i className="fas fa-plane"></i>
                                        </div>
                                        <h6 className="section-title__tagline">
                                            WHY CHOOSE US
                                        </h6>
                                        <span className="section-title__tagline-border"></span>
                                        <div className="section-title__shape-2">
                                            <i className="fas fa-plane"></i>
                                        </div>
                                    </div>

                                    <h3 className="section-title__title">
                                        <TextAnimation animationStyle="style1">
                                            Delivering Excellence in <br />
                                            <span>Every Mile</span>
                                        </TextAnimation>
                                    </h3>
                                </div>

                                <p className="skill-one__text">
                                    RJ Logistic is committed to providing reliable,
                                    efficient, and secure logistics solutions across India.
                                    With a modern fleet, experienced drivers, and an extensive
                                    network, we ensure every consignment reaches its
                                    destination safely and on time.
                                </p>

                                <div className="skill-one__progress-box">
                                    {barItem.map((bar: BarItem) => (
                                        <div
                                            className="skill-one__progress-item"
                                            key={bar.id}
                                        >
                                            <Progresbar
                                                title={bar.title}
                                                value={bar.value}
                                            />

                                            <p className="skill-one__progress-description">
                                                {bar.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="skill-one__btn-box">
                                    <Link href="#" className="thm-btn">
                                        Join With Us
                                        <span>
                                            <i className="icon-right-arrow"></i>
                                        </span>
                                    </Link>
                                </div>

                            </div>
                        </div>

                        <div className="col-xl-6 col-lg-6"></div>
                    </div>
                </div>
            </section>
            {/* Skill One End */}
        </>
    );
}
