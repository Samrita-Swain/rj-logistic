
"use client";

import Team11 from "@/assets/images/team/Mr.Arun-Jaiswal.webp";
import Team12 from "@/assets/images/team/Mrs.Jyoti-Jaiswal.webp";
import Team13 from "@/assets/images/team/Sangram-Sahoo.webp";
import Team14 from "@/assets/images/team/SajadYousuf.webp";
import Team15 from "@/assets/images/team/Baban-Parida.webp";
import Team16 from "@/assets/images/team/Amit-Baranwal.webp";
import Team17 from "@/assets/images/team/Md.Ansarul-Haque.webp";

import TextAnimation from "@/components/elements/TextAnimation";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

type SocialLink = {
    id: number;
    icon: string;
    url: string;
};

type TeamMember = {
    id: number;
    name: string;
    role: string;
    image: string | StaticImageData;
    socials: SocialLink[];
};

const teamMembersData: TeamMember[] = [
  
    {
        id: 1,
        name: "Mr. Arun Jaiswal",
        role: "Director",
        image: Team11,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    {
        id: 2,
        name: "Mrs. Jyoti Jaiswal",
        role: "Director",
        image: Team12,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
      {
        id: 3,
        name: "Mr. Amit Baranwal",
        role: "Chief Financial Officer (CFO)",
        image: Team16,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    {
        id: 4,
        name: "Mr. Sangram Sahoo",
        role: "Chief Executive Officer (CEO)",
        image: Team13,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    {
        id: 5,
        name: "Md. Ansarul Haque",
        role: "Hr Head",
        image: Team17,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    {
        id: 6,
        name: "Sajad Yousuf",
        role: "Senior Manager - Operation Head",
        image: Team14,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    {
        id: 7,
        name: "Baban Parida",
        role: "Senior Manager - Finance & Accounts",
        image: Team15,
        socials: [
            { id: 1, icon: "fab fa-facebook-f", url: "#" },
            { id: 2, icon: "fab fa-twitter", url: "#" },
            { id: 4, icon: "fab fa-instagram", url: "#" },
        ],
    },
    // {
    //     id: 6,
    //     name: "Manish Jaiswal",
    //     role: "Logistic Manager",
    //     image: Team14,
    //     socials: [
    //         { id: 1, icon: "fab fa-facebook-f", url: "#" },
    //         { id: 2, icon: "fab fa-twitter", url: "#" },
    //         { id: 3, icon: "fab fa-pinterest-p", url: "#" },
    //         { id: 4, icon: "fab fa-instagram", url: "#" },
    //     ],
    // },
    // {
    //     id: 7,
    //     name: "Pranaya Kumar Ghana",
    //     role: "Logistic Manager",
    //     image: Team14,
    //     socials: [
    //         { id: 1, icon: "fab fa-facebook-f", url: "#" },
    //         { id: 2, icon: "fab fa-twitter", url: "#" },
    //         { id: 3, icon: "fab fa-pinterest-p", url: "#" },
    //         { id: 4, icon: "fab fa-instagram", url: "#" },
    //     ],
    // },
];

export default function TeamOne() {
    return (
        <>
            {/* Team One Start */}
            <section className="team-one" id="team">

                <div className="team-one__shape-1"></div>

                <div className="container">

                    {/* Section Title */}
                    <div className="section-title text-center sec-title-animation animation-style1">

                        <div className="section-title__tagline-box">


                            <h6 className="section-title__tagline">
                                Our Team Members
                            </h6>

                        </div>

                        <h3 className="section-title__title">
                            Introduce Our Expert <br />
                                <span>Logistic Teams</span>
                        </h3>

                    </div>

                    {/* Team Carousel */}
                    <div className="team-one__carousel-wrapper">

                        <Swiper
                            modules={[Pagination, Autoplay]}
                            slidesPerView={4}
                            spaceBetween={25}
                            loop={true}
                            speed={1000}
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            
                            pagination={{
                                el: ".team-one-pagination",
                                clickable: true,
                            }}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                    spaceBetween: 15,
                                },
                                576: {
                                    slidesPerView: 2,
                                    spaceBetween: 20,
                                },
                                992: {
                                    slidesPerView: 3,
                                    spaceBetween: 20,
                                },
                                1200: {
                                    slidesPerView: 4,
                                    spaceBetween: 25,
                                },
                            }}
                            className="team-one-swiper"
                        >

                            {teamMembersData.map((member) => (

                                <SwiperSlide key={member.id}>

                                    <div className="team-one__single">

                                        <div className="team-one__img-box">

                                            <div className="team-one__img">

                                                <Image
                                                    src={member.image}
                                                    width={300}
                                                    height={270}
                                                    alt={member.name}
                                                    style={{
                                                        width: "100%",
                                                        height: "270px",
                                                        objectFit: "cover",
                                                    }}
                                                />

                                            </div>

                                        </div>

                                        <div className="team-one__content">

                                            <div className="team-one__title-box">

                                                <h3 className="team-one__title">
                                                    <Link href="/team-details">
                                                        {member.name}
                                                    </Link>
                                                </h3>

                                                <p className="team-one__sub-title">
                                                    {member.role}
                                                </p>

                                            </div>

                                            <div className="team-one__arrow-and-social">

                                                <div className="team-one__arrow">
                                                    <span className="fas fa-share-alt"></span>
                                                </div>

                                                <ul className="team-one__social list-unstyled">

                                                    {member.socials.map((social) => (

                                                        <li key={social.id}>
                                                            <Link href={social.url}>
                                                                <span className={social.icon}></span>
                                                            </Link>
                                                        </li>

                                                    ))}

                                                </ul>

                                            </div>

                                        </div>

                                    </div>

                                </SwiperSlide>

                            ))}

                        </Swiper>

                        {/* Carousel Controls */}
                        <div className="team-one__carousel-controls">

                           

                            <div className="team-one-pagination"></div>

                        

                        </div>

                    </div>

                </div>

            </section>
            {/* Team One End */}
        </>
    );
}
