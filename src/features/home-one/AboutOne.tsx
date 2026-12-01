"use client";

import React from 'react';
import AboutTwoShape1 from '@/assets/images/shapes/about-two-shape-1.png';
import AboutTwoShape2 from '@/assets/images/shapes/about-two-shape-2.png';
import AboutTwoShape3 from '@/assets/images/shapes/about-two-shape-3.png';
import AboutTwoShape4 from '@/assets/images/shapes/about-two-shape-4.png';
import AboutTwoImg1 from '@/assets/images/resources/rj-01.png';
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
                <div className="row">
                    <div className="col-xl-6">
                            <div className="about-two__left">
                                <FadeInAdvanced
                                    variant={'slideInLeft'}
                                    delay={100}
                                    duration={2500}
                                >
                                    <div className="about-two__img-box">
                                        <div className="about-two__img">
                                            <Image src={AboutTwoImg1} width={350} height={330} alt='' />
                                        </div>
                                        <div className="about-two__img-two">
                                            <Image src={AboutTwoImg2} width={382} height={360} alt='' />
                                        </div>
                                        <div className="about-two__counter">
                                            <div className="shape1"><Image src={AboutTwoShape1} width={129} height={130} alt='' /> </div>
                                            <div className="count-text-box count-box">
                                                <h2   ><CounterUp ending={20} duration={1500} /></h2>
                                                <span className="plus">+</span>
                                            </div>

                                            <p>Years Of <br />
                                                Experience</p>
                                        </div>
                                        <div className="about-two__shape-2 float-bob-x">
                                            <Image src={AboutTwoShape2} width={67} height={102} alt='shape' />
                                        </div>
                                        <div className="about-two__shape-3">
                                            <Image src={AboutTwoShape3} width={111} height={174} alt='shape' />
                                        </div>
                                        <div className="about-two__shape-4 float-bob-y">
                                            <Image src={AboutTwoShape4} width={104} height={72} alt='shape' />
                                        </div>
                                    </div>
                                </FadeInAdvanced>
                            </div>
                        </div>
                        
                   
                    <div className="col-xl-6">
                        <div className="about-one__right">
                            <div className="section-title text-left sec-title-animation animation-style2">
                                <div className="section-title__tagline-box">
                                    
                                    <h6 className="section-title__tagline">ABOUT US</h6>
                                    
                                    
                                </div>
                                <h3 className="section-title__title">
                                    <TextAnimation animationStyle="style2">
                                        Moving India Forward with <span>Reliable Logistics.</span>
                                    </TextAnimation>
                                </h3>
                            </div>
                            <p className="about-one__text">RJ Logistic is a trusted name in the logistics and transport industry, offering reliable and efficient services across India. With over 20+ years of experience, we are committed to ensuring your goods are delivered safely and on time.</p>
                            <div className="about-one__point-box">
                                <ul className="about-one__point">
                                    <li>
                                        <div className="about-one__point-icon" style={{ backgroundColor: '#000' }}>
                                            <span className="icon-worldwide-shipping-1"></span>
                                        </div>
                                        <div className="about-one__point-content">
                                            <h4>Logistics Expertise</h4>
                                            <p>We specialize in streamlined logistics solutions tailored for on-time delivery, warehouse management, and seamless supply chain operations across the country.</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="about-one__point-icon" style={{ backgroundColor: '#000' }}>
                                            <span className="icon-24-hours-service"></span>
                                        </div>
                                        <div className="about-one__point-content">
                                            <h4>Smart Transportation</h4>
                                            <p>Our transportation services ensure safe and prompt movement of goods with a focus on GPS tracking, route optimization, and fleet reliability.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="about-one__point-box-two">
                                <ul className="about-one__point-two">
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>Quality Control System</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>Affrodable Cost</p>
                                        </div>
                                    </li>
                                </ul>
                                <ul className="about-one__point-two about-one__point-two--three">
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>100% Satisfaction Guarantee</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="icon">
                                            <span className="fas fa-check"></span>
                                        </div>
                                        <div className="text">
                                            <p>On Time Delivery</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="about-one__btn-and-author-box">
                                <div className="about-one__btn-box">
                                    <Link href="#" className="thm-btn">Read More
                                        <span><i className="icon-right-arrow"></i></span>
                                    </Link>
                                </div>
                                {/* <div className="about-one__author-box">
                                    <div className="about-one__author-details">
                                        <div className="about-one__author-img-box">
                                            <div className="about-one__author-img">
                                                <Image src={AboutOneAuthorImg1} width={72} height={72} alt='about' />
                                            </div>
                                        </div>
                                        <div className="about-one__author-content">
                                            <h4>Dainel Brain</h4>
                                            <p>Co-Founder</p>
                                        </div>
                                    </div>
                                    <div className="about-one__author-sign">
                                        <Image src={AboutOneAuthorSign} width={86} height={70} alt='about' />
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutOne;
