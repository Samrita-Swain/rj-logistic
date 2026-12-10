"use client";
 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import ServicesOne12 from '@/assets/images/services/UnderprivilegedSocietyUpliftment.webp';
import ServicesOne13 from '@/assets/images/services/SkillDevelopment.webp';
import ServicesOne14 from '@/assets/images/services/Education.webp';
import ServicesOne15 from '@/assets/images/services/Environment.webp';
import ServicesOne16 from '@/assets/images/services/BookDistribution.webp';
import ServicesOne17 from '@/assets/images/services/AmbulanceServices.webp';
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
        iconClass: "icon-professional-services",
        title: "Education",
        path: "#",
        text: "Development of primary & secondary education, especially for young boys & girls. Promotion of ancient Hindu Puranic & Vedic studies. Group has initiated a good quality tuition program free of cost for students from class 6th to 10th."
    },
    {
        id: 2,
        image: ServicesOne12,
        iconClass: "icon-humanitarian-aid",
        title: "Underprivileged Society Upliftment",
        path: "#",
        text: "Monetary & non-monetary support to the deprived, caring & upliftment of people with various disabilities."
    },
    {
        id: 3,
        image: ServicesOne13,
        iconClass: "icon-man",
        title: "Skill Development",
        path: "#",
        text: "Contributing towards developing arts & crafts amongst other skills towards rural women to strengthen communities."
    },
    {
        id: 4,
        image: ServicesOne15,
        iconClass: "icon-protection",
        title: "Environment",
        path: "#",
        text: "Contributing towards forest conservations and tree plantations. Promoting green standards and paperless workspaces. Over 25,000 trees planted last year."
    },
    {
        id: 5,
        image: ServicesOne16,
        iconClass: "icon-pdf",
        title: "Book Distribution",
        path: "#",
        text: "Distributed over 10,000 books in rural and tribal areas to promote literacy and support under-resourced schools."
    },
    {
        id: 6,
        image: ServicesOne17,
        iconClass: "icon-24-hours-service",
        title: "Ambulance Services",
        path: "#",
        text: "Provision of ambulances across blocks for emergency healthcare support in underserved regions, ensuring timely medical response."
    },
];


export default function ServicesTwo() {
    return (
        <section className="services-two" id='services'>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        <h6 className="section-title__tagline">CSR Activity</h6>       
                    </div>
                    <h3 className="section-title__title">
                        <TextAnimation animationStyle="style1">
                          Further 
                            <span> Efforts</span>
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
                                        {/* <div className="services-two__btn">
                                            <Link href={service.path}>
                                                Read More <span className="icon-next"></span>
                                            </Link>
                                        </div> */}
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
