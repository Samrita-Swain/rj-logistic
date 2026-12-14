
"use client";

import TextAnimation from "@/components/elements/TextAnimation";

export default function ProcessOne() {
    return (
        <section className="process-one" >
            <div className="process-one__map"> </div>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                        
                        <h6 className="section-title__tagline">Working Process</h6>
                        
                    </div>
                    <h3 className="section-title__title">
                         A Smarter Approach  
                            <br />to <span>Seamless Logistics</span>
                    </h3>
                </div>
                <div className="process-one__inner">
                    <ul className="process-one__list list-unstyled">
                        <li>
                            <div className="process-one__icon">
                                <span className="icon-phone-call"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Requirement & Planning</h4>
                            <p className="process-one__text">We understand your transportation needs and develop tailored logistics plans for efficient cargo movement.</p>
                            <div className="process-one__shpae-1"></div>
                        </li>
                        <li>
                            <div className="process-one__icon">
                                <span className="icon-box1"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Load Management & Coordination</h4>
                            <p className="process-one__text">Our team coordinates bulk material handling, resource allocation, and shipment preparation with precision.</p>
                            <div className="process-one__shpae-1"></div>
                        </li>
                        <li>
                            <div className="process-one__icon">
                                <span className="icon-packaging"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Handling & Dispatch</h4>
                            <p className="process-one__text">We ensure organized cargo handling, operational coordination, and timely dispatch for smooth transportation.</p>
                            <div className="process-one__shpae-1"></div>
                        </li>
                        <li>
                            <div className="process-one__icon">
                                <span className="icon-truck"></span>
                                <div className="process-one__count"></div>
                            </div>
                            <h4 className="process-one__title">Transportation & Delivery</h4>
                            <p className="process-one__text">We focus on safe, reliable, and timely delivery through efficient transportation and real-time shipment tracking.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
