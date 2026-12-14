"use client";
import React from 'react';
import logoOne from '@/assets/images/resources/rj-logo.png';
import useTransportContext from '../context/useTransportContext';
import Link from 'next/link';
import Image from 'next/image';
import MainManuList from '../menu/MainManuList';
const HeaderOne: React.FC = () => {
    const { setIsSearch, setIsSidebar, setIsMobileManu } = useTransportContext();
    const handleMobileManu = (): void => {
        setIsMobileManu((pre: boolean) => !pre)
    }
    const handleSidebar = (): void => {
        setIsSidebar((pre) => !pre)
    }
    const handleSearch = (): void => {
        setIsSearch((pre: boolean) => !pre)
    }
    return (
        <header className="main-header">
            <div className="main-menu__top">
                <div className="main-menu__top-inner">
                    <ul className="list-unstyled main-menu__contact-list">
                        <li>
                            <div className="icon">
                                <i className="icon-phone-call"></i>
                            </div>
                            <div className="text">
                                <p><a href="tel:+917077730673">+91 7077730673</a></p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-email"></i>
                            </div>
                            <div className="text">
                                <p><a href="mailto:rj@rjlogistic.com">rj@rjlogistic.com</a>
                                </p>
                            </div>
                        </li>
                        <li>
                            <div className="icon">
                                <i className="icon-location1"></i>
                            </div>
                            <div className="text">
                                <p>At-N4/320F, IRC Village Nayapalli, Bhubaneswar</p>
                            </div>
                        </li>
                    </ul>
                    <p className="main-menu__top-welcome-text">Welcome to RJ Logistics</p>
                    <div className="main-menu__top-right">
                        <div className="main-menu__top-time">
                            <div className="main-menu__top-time-icon">
                                <span className="fas fa-clock"></span>
                            </div>
                            <p className="main-menu__top-text">Mon - Fri: 10:00 - 19:00</p>
                        </div>
                        <div className="main-menu__social">
                            <a href="https://www.linkedin.com/company/rj-logistic-pvt-ltd/" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
                            <a href="https://www.instagram.com/rjlogistic.pvt?dmpr=MXFvdmNrZmNkamZkMg==" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>
                </div>
            </div>
            <nav className="main-menu">
                <div className="main-menu__wrapper">
                    <div className="main-menu__wrapper-inner container">
                        <div className="main-menu__left">
                            <div className="main-menu__logo">
                                <Link href="/"><Image src={logoOne} width={170} height={40} alt="Logo" /></Link>
                            </div>
                        </div>
                        <div className="main-menu__main-menu-box">
                            <a href="#" className="mobile-nav__toggler" onClick={handleMobileManu}><i className="fa fa-bars"></i></a>
                            <MainManuList />
                        </div>
                        <div className="main-menu__right">
                            <div className="main-menu__call">
                                <div className="main-menu__call-icon">
                                    <i className="icon-phone-call"></i>
                                </div>
                                <div className="main-menu__call-content">
                                    <p className="main-menu__call-sub-title">Call Anytime</p>
                                    <h5 className="main-menu__call-number">
                                        <a href="tel:+917077730673">+91 7077730673</a>
                                    </h5>
                                </div>
                            </div>
                            
                            <div className="main-menu__nav-sidebar-icon" onClick={handleSidebar}>
                                <a className="navSidebar-button" href="#">
                                    <span className="icon-dots-menu-one"></span>
                                    <span className="icon-dots-menu-two"></span>
                                    <span className="icon-dots-menu-three"></span>
                                </a>
                            </div>
                            <div className="main-menu__btn-box">
                                <Link href="/contact" className="thm-btn">Join Us<span><i className="icon-right-arrow"></i></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default HeaderOne;
