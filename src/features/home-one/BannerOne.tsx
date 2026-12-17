
"use client";

import React from "react";
import Link from "next/link";
import TypingEffect from "@/components/elements/TypingEffect";
import videoImg1 from "@/assets/images/backgrounds/video-banner.webp";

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
                poster={videoImg1.src}
            >
                <source
                    src="/assets/video/rj-video.mp4"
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
                                <Link href="/about" className="thm-btn">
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
