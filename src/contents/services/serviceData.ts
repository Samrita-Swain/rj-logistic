
import ServicesOne11 from '@/assets/images/services/services-one-1-1.jpg';
import ServicesOne12 from '@/assets/images/services/service-2.webp';
import ServicesOne13 from '@/assets/images/services/service-3.webp';
import ServicesOne14 from '@/assets/images/services/service-1.webp';
import ServicesOne15 from '@/assets/images/services/services-05.webp';
import ServicesOne16 from '@/assets/images/services/services-04.webp';
import { StaticImageData } from 'next/image';

export interface ServiceItem {
    id: number;
    count: string;
    title: string;
    link: string;
    image: string | StaticImageData;
    iconClass: string;
    text: string;
    points?: string[];
}
export const servicesData: ServiceItem[] = [
    {
        id: 1,
        title: "Bulk Load Transportation",
        link: "#",
         image: ServicesOne14,
        iconClass: "icon-truck",
        count: "01",
        text: "We specialize in the efficient transport of bulk commodities such as minerals, raw materials, and aggregates. With a strong fleet and a focus on safety and timeliness, RJ Logistic ensures uninterrupted supply chain support for key industries like construction, mining, and manufacturing."
    },
    {
        id: 2,
        title: "Full Truck Load (FTL) Services",
        link: "#",
        image: ServicesOne12,
        iconClass: "icon-shipment",
        count: "02",
        text: "Our FTL solutions offer dedicated truck space for your cargo, ensuring security, speed, and reduced handling. Trusted by leading manufacturers and distributors, RJ Logistic delivers pan-India FTL services with precise route planning and digital tracking."
    },
    {
        id: 3,
        title: "Dedicated Fleet & Route Services",
        link: "#",
        image: ServicesOne13,
        iconClass: "icon-delivery-man",
        count: "03",
        text: "For clients with consistent transportation needs, we offer dedicated fleet services to ensure brand visibility, guaranteed availability, and consistent delivery performance. Whether it’s factory-to-warehouse or point-to-point delivery, RJ Logistic provides a seamless, scalable model tailored to your routes."
    },
    {
        id: 4,
        title: "Multimodal Transportation",
        link: "#",
        image: ServicesOne15,
        iconClass: "icon-truck",
        count: "04",
        text: "RJ Logistic provides flexible and efficient logistics solutions through integrated transportation modes to meet diverse cargo requirements across India. With FTL, LTL, and ODC shipment options, GPS-enabled dedicated fleets, and seamless land and rail transportation, we ensure reliable and efficient cargo movement with extensive Pan-India coverage."
    },
    {
        id: 5,
        title: "Express Cargo",
        link: "#",
        image: ServicesOne16,
        iconClass: "icon-shipment",
        count: "05",
        text: "RJ Logistic offers time-sensitive delivery solutions through optimized routes and real-time cargo tracking to ensure fast, reliable, and secure transportation. We provide cost-effective logistics services, convenient door-to-door pickup and delivery, continuous shipment visibility, and the fastest available transportation modes to destinations worldwide."
    },
    // {
    //     id: 6,
    //     title: "Fast Personal Delivery",
    //     link: "/personal-delivery",
    //     image: ServicesOne16,
    //     iconClass: "icon-delivery-man",
    //     count: "06",
    //     text: "A logistic service provider company plays a pivotal role in the global logistic service."
    // },
    // {
    //     id: 7,
    //     title: "Ocean Freight",
    //     link: "/ocean-transport",
    //     image: ServicesOne12,
    //     iconClass: "icon-shipment",
    //     count: "07",
    //     text: "A logistic service provider company plays a pivotal role in the global logistic service."
    // },
    // {
    //     id: 8,
    //     title: "Rail Freight",
    //     link: "/emergency-transport",
    //     image: ServicesOne13,
    //     iconClass: "icon-delivery-man",
    //     count: "08",
    //     text: "A logistic service provider company plays a pivotal role in the global logistic service."
    // },
];


export interface ServiceThreeItem {
    id: number;
    icon: string;
    title: string;
    description: string;
    link: string;
    animationVariant: 'fadeInLeft' | 'fadeInUp' | 'fadeInRight';
    delay: number;
}
 
export const servicesThreeData: ServiceThreeItem[] = [
    {
        id: 1,
        icon: "icon-worldwide-shipping",
        title: "Our Mission",
        description: "To be recognized as one of the best companies to work for by providing a transparent work environment and equal growth opportunities. To be recognized as the most trusted Logistics Company by providing time bound & cost-effective single window logistics solutions by continuously enhancing and expanding our 3PL services.",
        link: "#",
        animationVariant: "fadeInLeft",
        delay: 100,
    },
    {
        id: 2,
        icon: "icon-delivery-man",
        title: "Our Vision",
        description: "To improve the quality of lives of our employees, clients, vendors, shareholders and of the society at large by being recognized with impeccable reputation for trust, integrity, transparency & honesty.",
        link: "#",
        animationVariant: "fadeInUp",
        delay: 200,
    },
    {
        id: 3,
        icon: "icon-shipment",
        title: "20+ Years of Industry Experience",
        description: "RJ Group boasts over 20 years of collective experience, enabling us to understand and overcome unique logistics challenges with confidence and professionalism.",
        link: "#",
        animationVariant: "fadeInRight",
        delay: 300,
    },
  
];




export const servicesDatacontent: ServiceItem[] = [
    {
        id: 1,
        title: "Multimodal Transportation",
        link: "#",
        image: ServicesOne14,
        iconClass: "icon-truck",
        count: "01",
        text: "Flexible, efficient logistics using combined modes of transport to meet your cargo requirements across India.",
        points: [
            "Seamless Road, Rail & Air Connectivity",
            "Cost-Effective Transportation Solutions",
            "Reliable Pan-India Network",
            "Real-Time Shipment Tracking"
        ]
    },
    {
        id: 2,
        title: "Express Cargo",
        link: "#",
        image: ServicesOne12,
        iconClass: "icon-shipment",
        count: "02",
        text: "Time-sensitive delivery service using fastest routes and real-time visibility to ensure reliability.",
        points: [
            "Priority & Time-Bound Deliveries",
            "Fast and Secure Cargo Handling",
            "Real-Time Shipment Updates",
            "Reliable Door-to-Door Delivery"
        ]
    },
    {
        id: 3,
        title: "Warehouse & 3PL Services",
        link: "#",
        image: ServicesOne13,
        iconClass: "icon-delivery-man",
        count: "03",
        text: "Digitized, state-of-the-art warehousing solutions that support end-to-end 3PL operations.",
        points: [
            "Modern & Secure Warehousing",
            "Inventory Management Solutions",
            "Order Processing & Fulfillment",
            "End-to-End 3PL Support"
        ]
    },
];





