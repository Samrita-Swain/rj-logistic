
"use client"

import React, { useState } from 'react';
import Project11 from '@/assets/images/services/service-details-img-box-img-1.webp';
import Project12 from '@/assets/images/services/service-details-img-box-img-2.webp';
import Project13 from '@/assets/images/services/01.webp';
import Project14 from '@/assets/images/services/02.webp';
import Project15 from '@/assets/images/services/03.webp';
import Project16 from '@/assets/images/services/04.webp';
import Project17 from '@/assets/images/services/05.webp';
import Project18 from '@/assets/images/services/09.webp';
import FadeInAdvanced from '@/components/elements/FadeInAdvanced';
import Image from 'next/image';
import Link from 'next/link';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

type Project = {
    id: number;
    title: string;
    subTitle: string;
    image: string;
    animation: 'fadeInLeft' | 'fadeInRight';
    delay: number;
};

const projectsData: Project[] = [
    { id: 1, subTitle: "Logistics", title: "Quality Equipment", image: Project11.src, animation: 'fadeInLeft', delay: 100 },
    { id: 2, subTitle: "Logistics", title: "International Shipping", image: Project12.src, animation: 'fadeInLeft', delay: 300 },
    { id: 3, subTitle: "Logistics", title: "Safety Guaranteed", image: Project13.src, animation: 'fadeInRight', delay: 500 },
    { id: 4, subTitle: "Logistics", title: "Product Distribution", image: Project14.src, animation: 'fadeInRight', delay: 700 },
    { id: 5, subTitle: "Logistics", title: "Quality Equipment", image: Project15.src, animation: 'fadeInLeft', delay: 900 },
    { id: 6, subTitle: "Logistics", title: "International Shipping", image: Project16.src, animation: 'fadeInLeft', delay: 1100 },
    { id: 7, subTitle: "Logistics", title: "Safety Guaranteed", image: Project17.src, animation: 'fadeInRight', delay: 1200 },
    { id: 8, subTitle: "Logistics", title: "Product Distribution", image: Project18.src, animation: 'fadeInRight', delay: 1300 },
];

const ProjectsMain: React.FC = () => {
    const [openLightBox, setOpenLightBox] = useState<boolean>(false);
    const [index, setIndex] = useState<number>(0);

    const images = projectsData.map(project => ({
        src: project.image
    }));

    const handleImage = (idx: number): void => {
        setIndex(idx);
        setOpenLightBox(true);
    };

    return (
        <section className="skill-one">
            <div className="section-title text-center sec-title-animation animation-style1">
                    <div className="section-title__tagline-box">
                        <h6 className="section-title__tagline">OUR INITIATIVES</h6>       
                    </div>
                    <h3 className="section-title__title">
                        Making a Difference 
                            <span> Together</span>
                    </h3>
                </div>

            <div className="project-one__bottom">
                <div className="container">
                    <div className="row">
                        {projectsData.map((project, idx) => (
                            <div key={project.id} className="col-xl-3 col-lg-6 col-md-6">
                                <FadeInAdvanced
                                    variant={project.animation}
                                    delay={project.delay}
                                >
                                    <div className="project-one__single">
                                        <div className="project-one__img-box">

                                            <div
                                                className="project-one__img"
                                                onClick={() => handleImage(idx)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <Image
                                                    src={project.image}
                                                    width={403}
                                                    height={530}
                                                    alt={project.title}
                                                    style={{
                                                        width: "100%",
                                                        height: "300px",
                                                        objectFit: "cover",
                                                    }}
                                                />
                                            </div>

                                            {/* <div className="project-one__content">
                                                <div className="project-one__title-box">
                                                    <p className="project-one__sub-title">
                                                        {project.subTitle}
                                                    </p>

                                                    <h3 className="project-one__title">
                                                         {project.title}
                                                    </h3>
                                                </div>
                                            </div> */}

                                        </div>
                                    </div>
                                </FadeInAdvanced>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Lightbox
                open={openLightBox}
                close={() => setOpenLightBox(false)}
                index={index}
                slides={images}
            />

        </section>
    );
};

export default ProjectsMain;
