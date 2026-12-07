import type { Metadata } from 'next'

import DefaultBanner from '@/features/default-banner/DefaultBanner';
import React from 'react';

import ServiceDetailsImg1 from '@/assets/images/services/social-work.webp';
import ServiceDetailsImgBoxImg1 from '@/assets/images/services/service-details-img-box-img-1.jpg';
import ServiceDetailsImgBoxImg2 from '@/assets/images/services/service-details-img-box-img-2.jpg';
import TextAnimation from '@/components/elements/TextAnimation';
import Image from 'next/image';
import ServicesSocialWork from '@/features/home-one/ServicesSocialWork';

export const metadata: Metadata = {
    title: "Social Work | RJ Logistic Pvt. Ltd.",
}

const page: React.FC = () => {
    return (
        <>
            <DefaultBanner title='Social Work' />
           <section className="service-details">
                <div className="container">
                    <div className="section-title__tagline-box">
                        {/* <span className="section-title__tagline-border"></span>
                        <div className="section-title__shape-1">
                            <i className="fas fa-plane"></i>
                        </div> */}
                        <h6 className="section-title__tagline">Trusted Excellence</h6>
                        {/* <span className="section-title__tagline-border"></span>
                        <div className="section-title__shape-2">
                            <i className="fas fa-plane"></i>
                        </div> */}
                    </div>
                    <h3 className="section-title__title">
                        <TextAnimation animationStyle="style1">
                           Empowering the <br/> 
                            <span>Underserved & Saving Lives</span>
                        </TextAnimation>
                    </h3>
                    <p className="mb-5">Extending our commitment to society through community upliftment and accessible ambulance support.</p>
                    <div className="service-details__left">
                        <div className="row" style={{ alignItems: 'center' }}>
                            <div className="col-lg-6 col-sm-12 col-md-12">
                                <div className="service-details__img">
                                    <Image src={ServiceDetailsImg1} style={{ width: "100%", height: "auto" }} alt='' />
                                </div>
                               
                            </div>
                            <div className="col-lg-6 col-sm-12 col-md-12">
                                 <h3 className="service-details__title-1 mt-0">Uplifting Communities, Saving Lives</h3>
                                <p className="service-details__text-2">RJ Logistic is deeply committed to creating positive change through a wide range of social initiatives. With a focus on community welfare and long-term development, we consistently contribute to improving lives across urban and rural regions. 
                                    Our efforts include distributing essential resources, promoting sustainable practices, and fostering inclusive growth.</p>
                                    <p className="service-details__text-2 mb-0">One of our key initiatives is the provision of <b>free and emergency ambulance services</b> to underprivileged communities. Recognizing the urgent need for timely medical assistance, especially in remote areas, we have deployed fully-equipped ambulances that operate round-the-clock. These services not only ensure safe transport to hospitals but also bring critical care closer to those who need it most. Through this, we reaffirm our belief in acting with compassion, responsibility, and purpose—impacting lives far beyond the realm of logistics.</p>
                                
                            </div>
                        </div>
                                
                               
                            </div>
                </div>
            </section>
            <ServicesSocialWork />
        </>
    );
};

export default page;
