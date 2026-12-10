
import { ServiceItem, servicesDatacontent } from '@/contents/services/serviceData';
import DefaultBanner from '@/features/default-banner/DefaultBanner';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import TextAnimation from '@/components/elements/TextAnimation';
import Served from '@/features/home-one/Served';
import ClientLogo from '@/features/home-one/ClientLogo';


import {
  PanelsTopLeft,
  MapPin,
  Smartphone,
  UserRoundCheck,
  MessageSquareText,
  PackageCheck,
  CreditCard,
  ChartNoAxesCombined,
  ShieldCheck,
  Globe,
} from "lucide-react";

const specializedServices = [
  {
    icon: PanelsTopLeft,
    number: "01",
    title: "Control Tower",
    description: [
      "Single window solutions",
    ],
  },
  {
    icon: MapPin,
    number: "02",
    title: "Real-time Tracking",
    description: [
      "Real time GPS-enabled tracking for shipments",
    ],
  },
  {
    icon: Smartphone,
    number: "03",
    title: "Client Mobile App",
    description: [
      "Access from anywhere (iOS & Android)",
    ],
  },
  {
    icon: UserRoundCheck,
    number: "04",
    title: "Dedicated KAM",
    description: [
      "Managers for key accounts",
    ],
  },
  {
    icon: MessageSquareText,
    number: "05",
    title: "SMS & WhatsApp Notification",
    description: [
      "Shipment status via WhatsApp, SMS, and Email",
    ],
  },
  {
    icon: PackageCheck,
    number: "06",
    title: "Door Delivery",
    description: [
      "Consignment pick and pack facility",
    ],
  },
  {
    icon: CreditCard,
    number: "07",
    title: "Online Payment Gateway",
    description: [
      "Complete your payment from anywhere",
    ],
  },
  {
    icon: ChartNoAxesCombined,
    number: "08",
    title: "MIS Report",
    description: [
      "System-generated business reports for clients",
    ],
  },
  {
    icon: ShieldCheck,
    number: "09",
    title: "Insurance",
    description: [
      "Shipment insurance coverage",
    ],
  },
  {
    icon: Globe,
    number: "10",
    title: "All-in-One Website",
    description: [
      "Track, ship, support and get updates in one platform",
    ],
  },
];


const page: React.FC = () => {
    return (
        <>
            <DefaultBanner title='Services' />
            <section className="services-one services-page">
                <div className="container">
                   <div className="section-title text-center sec-title-animation animation-style1">
                                       <div className="section-title__tagline-box">
                                           <h6 className="section-title__tagline">We do things better</h6>       
                                       </div>
                                       <h3 className="section-title__title">
                                           <TextAnimation animationStyle="style1">
                                             Our 
                                               <span> Services</span>
                                           </TextAnimation>
                                       </h3>
                                   </div>
                    <div className="row">
                        {servicesDatacontent.map((service: ServiceItem) => (
                            <div className="col-xl-4 col-lg-6 col-md-6" key={service.id}>
                                <div className="services-one__single">
                                    <div className="services-one__img-box">
                                        <div className="services-one__img">
                                            <Image
                                                src={service.image}
                                                width={300}
                                                height={250}
                                                alt={service.title}
                                            />
                                        </div>
                                        <div className="services-one__icon services-one__icon-position">
                                            <span className={service.iconClass}></span>
                                        </div>
                                    </div>

                                    <div className="services-one__content">
                                        <div className="services-one__count">{service.count}</div>

                                        <h4 className="services-one__title">
                                           {service.title}
                                        </h4>

                                        <p className="services-one__text">{service.text}</p>

                                        <ul className="services-one__points">
    {service.points?.map((point, index) => (
        <li key={index}>{point}</li>
    ))}
</ul>
                                        
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="value-added">
                <div className="container">
                    {/* SPECIALIZED SERVICES */}
                            <div className="rj-services-section">
                              <div className="rj-block-heading">
                                <div>
                                    <div className="section-title__tagline-box">
                                            
                                            <h6 className="section-title__tagline">We do things better</h6>
                                            
                                        </div>
                                         <h3 className="section-title__title">
                                            <TextAnimation animationStyle="style2">
                                               Value Added 
                                                <span> Services</span>
                                            </TextAnimation>
                                        </h3>
                                 
                                </div>
                               
                              </div>
                    
                              <div className="rj-services-grid rj-services-grid-5">
                                {specializedServices.map((service) => {
                                  const Icon = service.icon;
                    
                                  return (
                                    <article className="rj-service-card" key={service.number} style={{border: "1px solid #2196f338"}}>
                                      <div className="rj-service-top">
                                        <div className="rj-service-icon">
                                          <Icon size={25} strokeWidth={1.8} />
                                        </div>
                    
                                        <span className="rj-service-number">
                                          {service.number}
                                        </span>
                                      </div>
                    
                                      <h4>{service.title}</h4>
                                      <p>{service.description}</p>
                    
                                      
                    
                                     
                                    </article>
                                  );
                                })}
                              </div>
                            </div>
                </div>
            </section>
            <Served />
            <ClientLogo />
        </>
    );
};

export default page;
