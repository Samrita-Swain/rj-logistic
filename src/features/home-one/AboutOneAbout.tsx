"use client";

import React from 'react';
import AboutTwoShape1 from '@/assets/images/shapes/about-two-shape-1.png';
import AboutTwoShape2 from '@/assets/images/shapes/about-two-shape-2.png';
import AboutTwoShape3 from '@/assets/images/shapes/about-two-shape-3.png';
import AboutTwoShape4 from '@/assets/images/shapes/about-two-shape-4.png';
import AboutTwoImg1 from '@/assets/images/resources/about-us-01.webp';
import AboutTwoImg2 from '@/assets/images/resources/rj-02.webp';
import AboutOneImg1 from '@/assets/images/resources/RJ-about.webp';
import AboutOneReviewImg11 from '@/assets/images/testimonial/user-01.webp';
import AboutOneReviewImg12 from '@/assets/images/testimonial/user-02.webp';
import AboutOneReviewImg13 from '@/assets/images/testimonial/user-01.webp';
import AboutOneReviewImg14 from '@/assets/images/testimonial/user-02.webp';
import AboutOneAuthorImg1 from '@/assets/images/resources/about-one-author-img-1.jpg';
import useTransportContext from '@/components/context/useTransportContext';
import FadeInAdvanced from '@/components/elements/FadeInAdvanced';
import Image from 'next/image';
import CounterUp from '@/components/elements/CounterUp';
import Link from 'next/link';
import TextAnimation from '@/components/elements/TextAnimation';

const AboutOne: React.FC = () => {
    const { handleVideoClick } = useTransportContext();
    return (
        <section className="about-one" id='about'>
            <div className="container">
                <div className="row" style={{ alignItems: 'center' }}>
                    <div className="col-xl-6">
                            <div className="about-two__left">
                                <FadeInAdvanced
                                    variant={'slideInLeft'}
                                    delay={100}
                                    duration={2500}
                                >
                                    <div>
                                            <Image src={AboutTwoImg1} width={500} height={330} alt='' style={{ borderRadius: '20px' }} />
                                        </div>
                                </FadeInAdvanced>
                            </div>
                        </div>
                        
                   
                    <div className="col-xl-6">
                        <div className="about-one__right">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    
                                    <h6 className="section-title__tagline">Proven Experience</h6>
                                    
                                    
                                </div>
                                <h3 className="section-title__title">
                                    <TextAnimation animationStyle="style2">
                                        Why <span>RJ Logistic Pvt. Ltd.</span>?
                                    </TextAnimation>
                                </h3>
                            </div>
                            
                          
                            <div className="about-one__point-box-two">
                                <ul className="about-one__point-two">
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>18+ years of industry experience</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>Specialization in bulk material handling</p>
                                        </div>
                                    </li>
                                     <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>Safe & compliant operations</p>
                                        </div>
                                    </li>
                                </ul>
                                <ul className="about-one__point-two about-one__point-two--three">
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>On-time delivery track record</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>Deep knowledge of mining corridors</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutOne;
