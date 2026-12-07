import type { Metadata } from 'next'

import DefaultBanner from '@/features/default-banner/DefaultBanner';
import AboutOneAbout from '@/features/home-one/AboutOneAbout';
import BrandOne from '@/features/home-one/BrandOne';
import DownloadAppOne from '@/features/home-one/DownloadAppOne';
import ServicesOne from '@/features/home-one/ServicesOne';
import SlidingTextOne from '@/features/home-one/SlidingTextOne';
import TestimonialThree from '@/features/home-three/TestimonialThree';
import BlogTwo from '@/features/home-two/BlogTwo';
import FindTransport from '@/features/home-two/FindTransport';
import TeamTwo from '@/features/home-two/TeamTwo';
import React from 'react';
import AboutThree from '@/features/home-three/AboutThree';
import ServicesThree from '@/features/home-three/ServicesThree';
import ProcessOneAbout from '@/features/home-one/ProcessOneAbout';
import LogisticsOverview from '@/features/home-one/LogisticsOverview';

export const metadata: Metadata = {
    title: "About Us | RJ Logistic Pvt. Ltd.",
}

const page: React.FC = () => {
    return (
        <>
            <DefaultBanner title='About' />
            <AboutThree />
            {/* <AboutOne /> */}
            {/* <SlidingTextOne /> */}
            {/* <ServicesOne /> */}
            <ServicesThree />
            <FindTransport />
            <ProcessOneAbout />
            <LogisticsOverview />
            <AboutOneAbout />
        </>
    );
};

export default page;
