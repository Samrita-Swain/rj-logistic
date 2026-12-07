
"use client";

import TextAnimation from "@/components/elements/TextAnimation";

export default function ProcessOne() {
    return (
        <section className="process-one" >
            <div className="process-one__map"> </div>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                        
                        <h6 className="section-title__tagline">OUR WORKING PROCESS</h6>
                        
                    </div>
                    <h3 className="section-title__title">
                        <TextAnimation animationStyle="style2">
                            Reliable Service from <br />
                            <span>Start to Finish</span>
                        </TextAnimation>
                    </h3>
                </div>
                <div className="process-one__inner">
                    <ul className="process-one__list list-unstyled">
                        <li className="process-one-about">
                            <div className="process-one__icon">
                                <span className="icon-phone-call"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">On-Time Delivery</h4>
                            <p className="process-one__text">We pride ourselves on our ability to deliver shipments on time with end-to-end GPS tracking.</p>
                            <div className="process-one__shpae-1"></div>
                        </li>
                        <li className="process-one-about">
                            <div className="process-one__icon">
                                <span className="icon-box1"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Secure Warehousing</h4>
                            <p className="process-one__text">State-of-the-art facilities with real-time inventory tracking and temperature control options.</p>
                            <div className="process-one__shpae-1"></div>
                        </li>
                        <li className="process-one-about">
                            <div className="process-one__icon">
                                <span className="icon-packaging"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Trusted Partnerships</h4>
                            <p className="process-one__text">We build lasting relationships with clients through transparency, reliability, and accountability.</p>
                            
                        </li>
                        
                    </ul>
                </div>
            </div>
        </section>
    );
}
