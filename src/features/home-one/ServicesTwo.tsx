"use client";
 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import ServicesOne12 from '@/assets/images/services/service-2.webp';
import ServicesOne13 from '@/assets/images/services/service-3.webp';
import ServicesOne14 from '@/assets/images/services/service-1.webp';
import ServicesOne15 from '@/assets/images/services/services-05.webp';
import ServicesOne16 from '@/assets/images/services/services-04.webp';
import Image, { StaticImageData } from 'next/image';
import TextAnimation from '@/components/elements/TextAnimation';
import Link from 'next/link';

interface ServiceItemTwo {
    id: number;
    image: string | StaticImageData;
    iconClass: string;
    title: string;
    path: string;
    text: string;
}
const servicesData: ServiceItemTwo[] = [
    {
        id: 1,
        image: ServicesOne14,
        iconClass: "icon-worldwide-shipping",
        title: "Bulk Load Transportation",
        path: "#",
        text: "We specialize in the efficient transport of bulk commodities such as minerals, raw materials, and aggregates. With a strong fleet and a focus on safety and timeliness, RJ Logistic ensures uninterrupted supply chain support for key industries like construction, mining, and manufacturing."
    },
    {
        id: 2,
        image: ServicesOne12,
        iconClass: "icon-shipment",
        title: "Full Truck Load (FTL) Services",
        path: "#",
        text: "Our FTL solutions offer dedicated truck space for your cargo, ensuring security, speed, and reduced handling. Trusted by leading manufacturers and distributors, RJ Logistic delivers pan-India FTL services with precise route planning and digital tracking."
    },
    {
        id: 3,
        image: ServicesOne13,
        iconClass: "icon-delivery-man",
        title: "Dedicated Fleet & Route Services",
        path: "/track-transport",
        text: "For clients with consistent transportation needs, we offer dedicated fleet services to ensure brand visibility, guaranteed availability, and consistent delivery performance. Whether it’s factory-to-warehouse or point-to-point delivery, RJ Logistic provides a seamless, scalable model tailored to your routes."
    },
    {
        id: 4,
        image: ServicesOne15,
        iconClass: "icon-truck",
        title: "Multimodal Transportation",
        path: "#",
        text: "RJ Logistic provides flexible and efficient logistics solutions through integrated transportation modes to meet diverse cargo requirements across India. With FTL, LTL, and ODC shipment options, GPS-enabled dedicated fleets, and seamless land and rail transportation, we ensure reliable and efficient cargo movement with extensive Pan-India coverage."
    },
    {
        id: 5,
        image: ServicesOne16,
        iconClass: "icon-shipment",
        title: "Express Cargo",
        path: "/track-transport",
        text: "RJ Logistic offers time-sensitive delivery solutions through optimized routes and real-time cargo tracking to ensure fast, reliable, and secure transportation. We provide cost-effective logistics services, convenient door-to-door pickup and delivery, continuous shipment visibility, and the fastest available transportation modes to destinations worldwide."
    },
];

export default function ServicesTwo() {
    return (
        <section className="services-two" id='services'>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        <h6 className="section-title__tagline">What We Do</h6>       
                    </div>
                    <h3 className="section-title__title">
                        <TextAnimation animationStyle="style1">
                           We are problem-solvers who believe in <br />
                            <span>smart logistics.</span>
                        </TextAnimation>
                    </h3>
                </div>
                <div className="services-two__carousel owl-theme owl-carousel">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        speed={1000}
                        modules={[Navigation, Autoplay, Pagination]}
                        breakpoints={{
                            0: { slidesPerView: 1, spaceBetween: 10 },
                            640: { slidesPerView: 2, spaceBetween: 20 },
                            1024: { slidesPerView: 3, spaceBetween: 30 },
                        }}
                    >
                        {servicesData.map((service: ServiceItemTwo) => (
                            <SwiperSlide className="item" key={service.id}>
                                <div className="services-two__single">
                                    <div className="services-two__img">
                                        <Image src={service.image} width={410} height={300} alt={service.title} />
                                    </div>
                                    <div className="services-two__content">
                                        <div className="services-two__icon">
                                            <span className={service.iconClass}></span>
                                        </div>
                                        <div className="services-two__title">
                                            <h3>
                                                <Link href={service.path}>{service.title}</Link>
                                            </h3>
                                        </div>
                                        <p className="services-two__text">{service.text}</p>
                                        {/* <ul className="services-two__point">
                                            <li>
                                                <div className="icon"><span className="fas fa-check"></span></div>
                                                <div className="text"><p>Quality Control System</p></div>
                                            </li>
                                            <li>
                                                <div className="icon"><span className="fas fa-check"></span></div>
                                                <div className="text"><p>Real-Time Tracking</p></div>
                                            </li>
                                            <li>
                                                <div className="icon"><span className="fas fa-check"></span></div>
                                                <div className="text"><p>100% True Result Provide</p></div>
                                            </li>
                                        </ul> */}
                                        <div className="services-two__btn">
                                            <Link href={service.path}>
                                                Read More <span className="icon-next"></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>

    );
}
