"use client";

import type { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import TestimonialTwoShape1 from '@/assets/images/shapes/testimonial-two-shape-1.png';
import Testimonial21 from '@/assets/images/testimonial/male-user.webp';
import Testimonial22 from '@/assets/images/testimonial/male-user.webp';
import Testimonial23 from '@/assets/images/testimonial/male-user.webp';
import Testimonial24 from '@/assets/images/testimonial/male-user.webp';
import Testimonial25 from '@/assets/images/testimonial/male-user.webp';
import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import TextAnimation from '@/components/elements/TextAnimation';
import Link from 'next/link';

interface TestimonialItem {
    id: number;
    name: string;
    designation: string;
    text: string;
    clientImage: string | StaticImageData; // Imported image variable (e.g., Testimonial21)
    rating: number; // Number of stars to show
}
const testimonialData: TestimonialItem[] = [
    {
        id: 1,
        name: "Rajesh Pradhan",
        designation: "Operations Manager",
        text: "RJ Logistics has been a reliable partner for our transportation requirements. Their professional team ensures smooth coordination, timely deliveries and efficient handling of bulk materials. We appreciate their commitment to quality service.",
        clientImage: Testimonial21,
        rating: 5
    },
    {
        id: 2,
        name: "Suraj Ranjan Ray",
        designation: "Logistics Head",
        text: "We have had a positive experience working with RJ Logistics. Their transportation management and operational support have helped streamline our logistics activities. Their team is responsive, professional and dependable.",
        clientImage: Testimonial22,
        rating: 5
    },
    {
        id: 3,
        name: "Sidharth Nayak",
        designation: "Supply Chain Manager",
        text: "RJ Logistics demonstrates excellent coordination and dedication towards efficient cargo movement. Their focus on safety, communication and operational efficiency makes them a valuable logistics partner.",
        clientImage: Testimonial23,
        rating: 5
    },
    {
        id: 4,
        name: "Dipti Ranjan Biswal",
        designation: "Procurement Manager",
        text: "The team at RJ Logistics understands the importance of reliable transportation in business operations. Their professional approach and commitment to customer satisfaction make working with them a smooth experience.",
        clientImage: Testimonial24,
        rating: 5
    },
    {
        id: 5,
        name: "Sandeep Patel",
        designation: "Project Manager",
        text: "RJ Logistics has shown strong capabilities in managing transportation and logistics requirements. Their coordination, service support and focus on timely execution make them a dependable business partner.",
        clientImage: Testimonial25,
        rating: 5
    },
    
];

export default function TestimonialTwo() {
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
    return (
        <section className="testimonial-two">
            <div className="container">
                <div className="section-title text-left sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        
                        <h6 className="section-title__tagline">Client Feedback
                        </h6>
                       
                    </div>
                    <h3 className="section-title__title">
                         Happy
                            Client Feedback <br /> <span>About Our Service</span>
                    </h3>
                </div>
                <div className="testimonial-two__middle">
                    <div className="testimonial-two__carousel owl-carousel owl-theme">
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            spaceBetween={20}
                            slidesPerView={3}
                            loop={true}
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: false,
                            }}
                            speed={1000}
                            onSwiper={setSwiperInstance}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                },
                                768: {
                                    slidesPerView: 1,
                                },
                                1024: {
                                    slidesPerView: 2,
                                },
                                1200: {
                                    slidesPerView: 3,
                                },
                            }}
                        >
                            {testimonialData.map((item) => (
                                <SwiperSlide className="item" key={item.id}>
                                    <div className="testimonial-two__single">
                                        <div className="testimonial-two__single-inner">
                                            <div className="testimonial-two__shape-1">
                                                <Image src={TestimonialTwoShape1} width={163} height={164} alt="shape" />
                                            </div>
                                            <div className="testimonial-two__quote">
                                                <i className="fas fa-quote-left"></i>
                                            </div>

                                            <div className="testimonial-two__ratting">
                                                {/* Generates stars based on the rating number */}
                                                {[...Array(item.rating)].map((_, index) => (
                                                    <span key={index} className="fas fa-star"></span>
                                                ))}
                                            </div>

                                            <p className="testimonial-two__text">{item.text}</p>

                                            <div className="testimonial-two__client-info">
                                                <div className="testimonial-two__client-img">
                                                    <Image src={item.clientImage} width={65} height={65} alt={item.name} />
                                                </div>
                                                <div className="testimonial-two__client-content">
                                                    <h3><Link href="/testimonials">{item.name}</Link></h3>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="owl-nav">
                            <button type="button" role="presentation" className="owl-prev" onClick={() => swiperInstance?.slidePrev()}>
                                <span className="icon-right-arrow"></span>
                            </button>
                            <button type="button" role="presentation" className="owl-next" onClick={() => swiperInstance?.slideNext()}>
                                <span className="icon-right-arrow"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
