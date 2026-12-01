
"use client";

import React from "react";
import Link from "next/link";
import TypingEffect from "@/components/elements/TypingEffect";

const BannerOne: React.FC = () => {
    return (
        <section className="banner-one" id="home">

            {/* Background Video */}
            <video
                className="banner-one__video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
            >
                <source
                    src="https://rjlogistic.com/assets/BGVIDEO1-BpUhqziX.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Black Overlay */}
            <div className="banner-one__overlay"></div>

            <div className="banner-one__pattern"></div>

            <div className="container">
                <div className="banner-one__inner">
                    <div className="banner-one__content-box">

                        <p className="banner-one__sub-title">
                            Moving Beyond Boundaries, Delivering Excellence.
                        </p>

                        <h2 className="banner-one__title">
                            Welcome to <br />
                            <TypingEffect strings={["RJ Logistic Pvt. Ltd."]} />
                        </h2>

                        <p className="banner-one__text">
                            Powering Logistics Across the Nation
                        </p>

                        <div className="banner-one__btn-and-review-box">
                            <div className="banner-one__btn-box">
                                <Link href="#" className="thm-btn">
                                    Discover More
                                    <span>
                                        <i className="icon-right-arrow"></i>
                                    </span>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
};

export default BannerOne;
