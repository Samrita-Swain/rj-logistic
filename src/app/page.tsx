
import FooterOne from '@/components/footers/FooterOne';
import HeaderOne from '@/components/headers/HeaderOne';
import StrickyHeader from '@/components/headers/StrickyHeader';

import ScrollReveal from '@/components/ScrollReveal';

import AboutOne from '@/features/home-one/AboutOne';
import BannerOne from '@/features/home-one/BannerOne';
import FaqOne from '@/features/home-one/FaqOne';
import ProcessOne from '@/features/home-one/ProcessOne';
import ServicesTwo from '@/features/home-one/ServicesTwo';
import SkillOne from '@/features/home-one/SkillOne';
import TeamOne from '@/features/home-one/TeamOne';
import TestimonialTwo from '@/features/home-one/TestimonialTwo';

const Page = () => {
  return (
    
<div className="page-wrapper">

  <HeaderOne />

  <BannerOne />

  <ScrollReveal type="left">
    <AboutOne />
  </ScrollReveal>

  <ScrollReveal type="zoom" delay={0.1}>
    <ServicesTwo />
  </ScrollReveal>

  <ScrollReveal type="right">
    <SkillOne />
  </ScrollReveal>

  <ScrollReveal type="up">
    <ProcessOne />
  </ScrollReveal>

  <ScrollReveal type="blur">
    <TestimonialTwo />
  </ScrollReveal>

  <ScrollReveal type="rotate">
    <TeamOne />
  </ScrollReveal>

  <ScrollReveal type="fade">
    <FaqOne />
  </ScrollReveal>

  <FooterOne />

  <StrickyHeader />

</div>

  );
};

export default Page;
