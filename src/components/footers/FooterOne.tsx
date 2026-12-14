"use client";
import React from 'react';
import FooterLogo from '@/assets/images/resources/rj-logo.png';
import FadeInAdvanced from '../elements/FadeInAdvanced';
import Link from 'next/link';
import Image from 'next/image';
const FooterOne: React.FC = () => {
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
    }

    return (
        <footer className="site-footer">
            <div className="site-footer__shape-bg" ></div>
            <div className="container">
                <div className="site-footer__top">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="footer-widget__column footer-widget__newsletter">
                                <h3 className="footer-widget__newsletter-title">Subscribe To Our Newsletter To<br />
                                    Get
                                    Latest Update</h3>
                                <form className="footer-widget__newsletter-form contact-form-validated" onSubmit={handleSubmit}>
                                    <div className="footer-widget__newsletter-form-input-box">
                                        <input type="email" placeholder="Enter email" name="email" />
                                    </div>
                                    <button type="submit" className="footer-widget__newsletter-btn thm-btn">Subscribe
                                        <span><i className="icon-right-arrow"></i></span>
                                    </button>
                                    <div className="result"></div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="site-footer__middle">
                    <div className="row">
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <FadeInAdvanced variant={'fadeInUp'} delay={100} >
                                <div className="footer-widget__column footer-widget__about">
                                    <div className="footer-widget__logo">
                                        <Link href="/"><Image src={FooterLogo} width={200} height={60} alt='Logo' /></Link>
                                    </div>
                                    <p className="footer-widget__about-text">Safe, Convenient & Reliable Transportation of your goods anywhere in the country. </p>
                                    <div className="site-footer__social">
                                        <Link href="https://www.instagram.com/rjlogistic.pvt?dmpr=MXFvdmNrZmNkamZkMg==" target="_blank" rel="noopener noreferrer"><i className="icon-instagram"></i></Link>
                                        <Link href="https://www.linkedin.com/company/rj-logistic-pvt-ltd/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></Link>
                                    </div>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={200}
                            >
                                <div className="footer-widget__column footer-widget__usefull-link">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Quick Links</h3>
                                    </div>
                                    <div className="footer-widget__link-box">
                                        <ul className="footer-widget__link list-unstyled">
                                            <li><Link href="/about">About Us</Link></li>
                                            
                                            <li><Link href="/team">Our Team</Link></li>
                                            <li><Link href="/career">Career</Link></li>
                                            
                                            <li><Link href="/contact">Contact</Link></li>
                                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                                            <li><Link href="/terms-and-condition">Terms & Condition</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={300}
                            >
                                <div className="footer-widget__column footer-widget__services">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Our Services</h3>
                                    </div>
                                    <ul className="footer-widget__link list-unstyled">
                                        <li><Link href="/services">Services</Link></li>
                                        <li><Link href="/social-work">Social Work</Link></li>
                                       
                                    </ul>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={400}
                            >
                                <div className="footer-widget__contact-box">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Official info</h3>
                                    </div>
                                    <ul className="footer-widget__contact list-unstyled">
                                        <li>
                                            <div className="icon">
                                                <span className="icon-phone-call"></span>
                                            </div>
                                            <div className="content">
                                                <p><a href="tel:+91 7077730658">+91 7077730658</a></p>
                                                <p><a href="tel:+91 7894461992">+91 7894461992</a></p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <span className="icon-email"></span>
                                            </div>
                                            <div className="content">
                                                <p><a href="mailto:rj@rjlogistic.com">rj@rjlogistic.com</a>
                                                </p>
                                                
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <span className="icon-location1"></span>
                                            </div>
                                            <div className="content">
                                                <p>At-N4/320F, IRC Village Nayapalli, Bhubaneswar Khurda, Odisha, Pin-751015</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </FadeInAdvanced>
                        </div>
                    </div>
                </div>
                <div className="site-footer__middle-mobile">
                     <div className="logo-section">
                            <FadeInAdvanced variant={'fadeInUp'} delay={100} >
                                <div className="footer-widget__column footer-widget__about">
                                    <div className="footer-widget__logo">
                                        <Link href="/"><Image src={FooterLogo} width={200} height={70} alt='Logo' /></Link>
                                    </div>
                                    <p className="footer-widget__about-text">Safe, Convenient & Reliable Transportation of your goods anywhere in the country. </p>
                                    
                                </div>
                            </FadeInAdvanced>
                        </div>
                    <div className="row">
                        <div className="col-5 col-sm-5 col-md-5 col-lg-5 col-xl-5">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={200}
                            >
                                <div className="footer-widget__column footer-widget__usefull-link">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Quick Links</h3>
                                    </div>
                                    <div className="footer-widget__link-box">
                                        <ul className="footer-widget__link list-unstyled">
                                            <li><Link href="/about">About Us</Link></li>
                                            
                                            <li><Link href="/team">Our Team</Link></li>
                                            <li><Link href="/career">Career</Link></li>
                                            
                                            <li><Link href="/contact">Contact</Link></li>
                                            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                                            <li><Link href="/terms-and-condition">Terms & Condition</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-7 col-sm-7 col-md-7 col-lg-7 col-xl-7">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={400}
                            >
                                <div className="footer-widget__contact-box">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Official info</h3>
                                    </div>
                                    <ul className="footer-widget__contact list-unstyled">
                                        <li>
                                            <div className="icon">
                                                <span className="icon-phone-call"></span>
                                            </div>
                                            <div className="content">
                                                <p><a href="tel:+91 7077730658">+91 7077730658</a></p>
                                                <p><a href="tel:+91 7894461992">+91 7894461992</a></p>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <span className="icon-email"></span>
                                            </div>
                                            <div className="content">
                                                <p><a href="mailto:rj@rjlogistic.com">rj@rjlogistic.com</a>
                                                </p>
                                                
                                            </div>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <span className="icon-location1"></span>
                                            </div>
                                            <div className="content">
                                                <p>At-N4/320F, IRC Village Nayapalli, Bhubaneswar Khurda, Odisha, Pin-751015</p>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-5 col-sm-5 col-md-5 col-lg-5 col-xl-5">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={300}
                            >
                                <div className="footer-widget__column footer-widget__services">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Our Services</h3>
                                    </div>
                                    <ul className="footer-widget__link list-unstyled">
                                        <li><Link href="/services">Services</Link></li>
                                        <li><Link href="/social-work">Social Work</Link></li>
                                       
                                    </ul>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        <div className="col-7 col-sm-7 col-md-7 col-lg-7 col-xl-7">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={300}
                            >
                                <div className="footer-widget__column footer-widget__services">
                                    <div className="footer-widget__title-box">
                                        <h3 className="footer-widget__title">Let's Stay In Toch</h3>
                                    </div>
                                    <div className="site-footer__social mb-5 border-0">
                                         <Link href="https://www.instagram.com/rjlogistic.pvt?dmpr=MXFvdmNrZmNkamZkMg==" target="_blank" rel="noopener noreferrer"><i className="icon-instagram"></i></Link>
                                        <Link href="https://www.linkedin.com/company/rj-logistic-pvt-ltd/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></Link>
                                    </div>
                                    
                                </div>
                            </FadeInAdvanced>
                        </div>
                        
                    </div>
                    <form className="footer-widget__newsletter-form contact-form-validated" onSubmit={handleSubmit}>
                                    <div className="footer-widget__newsletter-form-input-box">
                                        <input type="email" placeholder="Enter email" name="email" />
                                    </div>
                                    <button type="submit" className="footer-widget__newsletter-btn thm-btn">Subscribe
                                        <span><i className="icon-right-arrow"></i></span>
                                    </button>
                                    <div className="result"></div>
                                </form>
                </div>
            </div>


            <div className="site-footer__bottom">
                <div className="container">
                    <div className="site-footer__bottom-inner">
                        <p className="site-footer__bottom-text">
                            © Copywright 2026 by <a href="#">RJ Logistics</a> Design & Developed By <a href="https://crushaderstech.com/">Crushaders Tech</a>.
                        </p>
                        {/* <ul className="list-unstyled site-footer__bottom-menu">
                            <li><Link href="#">Support</Link></li>
                            <li><Link href="#">Terms and Condition</Link></li>
                            <li><Link href="#">Privacy and Policy</Link></li>
                        </ul> */}
                    </div>
                </div>
            </div>

        </footer>
    );
};

export default FooterOne;
