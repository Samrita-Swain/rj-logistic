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
import Link from "next/link";
import {
  ShieldCheck,
  UserRound,
  Database,
  FileText,
  Share2,
  Cookie,
  LockKeyhole,
  Clock,
  Scale,
  ExternalLink,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";

import styles from "@/assets/css/privacy-policy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | RJ Logistic Private Limited",
  description:
    "Read the Privacy Policy of RJ Logistic Private Limited to understand how we collect, use, process, and protect your personal information.",
};

const policySections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    icon: ShieldCheck,
    content: (
      <p>
        RJ Logistic Private Limited (&quot;Company&quot;, &quot;we&quot;,
        &quot;our&quot;, or &quot;us&quot;) respects your privacy and is
        committed to protecting your personal information. This Privacy
        Policy explains how we collect, use, process, and protect
        information when you visit our website or communicate with us
        regarding our logistics and transportation services.
      </p>
    ),
  },
  {
    id: "information",
    number: "02",
    title: "Information We Collect",
    icon: UserRound,
    content: (
      <>
        <p>
          Depending on your interaction with our website and services,
          we may collect the following information:
        </p>
        <ul>
          <li>Full name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Company name and business details</li>
          <li>Address and location information</li>
          <li>Service enquiries and shipment-related information</li>
          <li>
            IP address, browser type, and website usage information.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "usage",
    number: "03",
    title: "How We Use Your Information",
    icon: Database,
    content: (
      <>
        <p>
          We may use the collected information for the following purposes:
        </p>
        <ul>
          <li>Responding to customer enquiries.</li>
          <li>Providing logistics and transportation services.</li>
          <li>Processing service requests and quotations.</li>
          <li>Communicating service-related updates.</li>
          <li>Improving website functionality and customer experience.</li>
          <li>Maintaining business records.</li>
          <li>
            Complying with applicable legal and regulatory obligations.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    number: "04",
    title: "Information Sharing and Disclosure",
    icon: Share2,
    content: (
      <p>
        We may share relevant information with authorised employees,
        logistics partners, technology service providers, and government
        authorities where necessary for service delivery, business
        operations, or compliance with applicable laws.
      </p>
    ),
  },
  {
    id: "cookies",
    number: "05",
    title: "Cookies and Tracking Technologies",
    icon: Cookie,
    content: (
      <p>
        Our website may use cookies and similar technologies to improve
        website functionality, analyse visitor activity, and enhance the
        browsing experience. Users may manage their cookie preferences
        through their browser settings or available website controls.
      </p>
    ),
  },
  {
    id: "security",
    number: "06",
    title: "Data Security",
    icon: LockKeyhole,
    content: (
      <p>
        We take reasonable technical and organisational measures to
        protect personal information against unauthorised access, misuse,
        disclosure, alteration, or loss. However, no method of electronic
        transmission or storage can guarantee absolute security.
      </p>
    ),
  },
  {
    id: "retention",
    number: "07",
    title: "Data Retention",
    icon: Clock,
    content: (
      <p>
        Personal information is retained only for as long as reasonably
        necessary to fulfil the purposes for which it was collected or
        to comply with applicable legal, contractual, and regulatory
        requirements.
      </p>
    ),
  },
  {
    id: "rights",
    number: "08",
    title: "Your Privacy Rights",
    icon: Scale,
    content: (
      <>
        <p>
          Subject to applicable laws, individuals may have the right to:
        </p>
        <ul>
          <li>Access their personal information.</li>
          <li>Request correction or updating of inaccurate information.</li>
          <li>Request deletion of personal information.</li>
          <li>Withdraw consent where applicable.</li>
          <li>
            Raise concerns regarding the processing of personal
            information.
          </li>
        </ul>
        <p>
          Requests may be submitted through our official contact details.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    number: "09",
    title: "Third-Party Links",
    icon: ExternalLink,
    content: (
      <p>
        Our website may contain links to external websites. RJ Logistic
        Private Limited is not responsible for the privacy practices or
        content of third-party websites.
      </p>
    ),
  },
  {
    id: "changes",
    number: "10",
    title: "Changes to This Privacy Policy",
    icon: RefreshCw,
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect
        changes in our business practices, website functionality, or
        legal requirements. The updated policy will be published on
        this website.
      </p>
    ),
  },
];

const contents = [
  { id: "introduction", title: "Introduction" },
  { id: "information", title: "Information We Collect" },
  { id: "usage", title: "How We Use Your Information" },
  { id: "sharing", title: "Information Sharing and Disclosure" },
  { id: "cookies", title: "Cookies and Tracking Technologies" },
  { id: "security", title: "Data Security" },
  { id: "retention", title: "Data Retention" },
  { id: "rights", title: "Your Privacy Rights" },
  { id: "third-party", title: "Third-Party Links" },
  { id: "changes", title: "Changes to This Privacy Policy" },
  { id: "contact", title: "Contact Us" },
];

const page: React.FC = () => {
    return (
       <>
            {/* <DefaultBanner title='Privacy Policy' /> */}
            <main className={styles.privacyPage}>
      {/* PAGE BANNER */}
      <section className={styles.pageBanner}>
        <div className={styles.bannerOverlay} />
        <div className={styles.container}>
          <div className={styles.bannerContent}>
            <span className={styles.eyebrow}>
              YOUR PRIVACY MATTERS
            </span>

            <h1>Privacy Policy</h1>

            <p>
              Your trust matters to us. Learn how RJ Logistic protects
              and handles your personal information.
            </p>

            <div className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <ChevronRight size={15} />
              <span>Privacy Policy</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className={styles.introSection}>
        <div className={styles.container}>
          <div className={styles.introCard}>
            <div className={styles.introIcon}>
              <ShieldCheck size={32} />
            </div>

            <div>
              <span className={styles.sectionLabel}>
                PRIVACY & DATA PROTECTION
              </span>
              <h2>Your Information. Our Responsibility.</h2>
              <p>
                At RJ Logistic Private Limited, we value your trust and
                are committed to handling your personal information
                responsibly throughout your journey with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className={styles.policySection}>
        <div className={styles.container}>
          <div className={styles.policyLayout}>

            {/* TABLE OF CONTENTS */}
            <aside className={styles.sidebar}>
              <div className={styles.sidebarInner}>
                <span className={styles.sidebarLabel}>
                  QUICK NAVIGATION
                </span>

                <h3>On This Page</h3>

                <nav className={styles.toc}>
                  {contents.map((item, index) => (
                    <a
                      href={`#${item.id}`}
                      key={item.id}
                      className={styles.tocLink}
                    >
                      <span className={styles.tocNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.title}</span>
                      <ChevronRight size={15} />
                    </a>
                  ))}
                </nav>

                <div className={styles.sidebarHelp}>
                  <div className={styles.helpIcon}>
                    <Mail size={21} />
                  </div>
                  <h4>Have Questions?</h4>
                  <p>
                    Contact our team for privacy-related queries.
                  </p>
                  <a href="mailto:rj@rjlogistic.com">
                    Contact Us <ChevronRight size={15} />
                  </a>
                </div>
              </div>
            </aside>

            {/* MAIN POLICY */}
            <div className={styles.policyContent}>
              <div className={styles.policyTop}>
                <div>
                  <span className={styles.sectionLabel}>
                    RJ LOGISTIC PRIVATE LIMITED
                  </span>
                  <h2>Our Privacy Commitment</h2>
                </div>

                <div className={styles.policyBadge}>
                  <ShieldCheck size={17} />
                  <span>Privacy & Protection</span>
                </div>
              </div>

              {policySections.map((section) => {
                const Icon = section.icon;

                return (
                  <article
                    className={styles.policyCard}
                    id={section.id}
                    key={section.id}
                  >
                    <div className={styles.policyHeading}>
                      <div className={styles.policyIcon}>
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <div className={styles.policyTitle}>
                        <span>SECTION {section.number}</span>
                        <h3>{section.title}</h3>
                      </div>
                    </div>

                    <div className={styles.policyText}>
                      {section.content}
                    </div>
                  </article>
                );
              })}

              {/* CONTACT SECTION */}
              <article
                className={`${styles.policyCard} ${styles.contactCard}`}
                id="contact"
              >
                <div className={styles.policyHeading}>
                  <div className={styles.policyIcon}>
                    <FileText size={22} strokeWidth={1.8} />
                  </div>

                  <div className={styles.policyTitle}>
                    <span>SECTION 11</span>
                    <h3>Contact Us</h3>
                  </div>
                </div>

                <div className={styles.policyText}>
                  <p>
                    For questions, privacy-related requests, or
                    grievances, please contact:
                  </p>
                </div>

                <div className={styles.contactDetails}>
                  <div className={styles.contactCompany}>
                    RJ Logistic Private Limited
                  </div>

                  <a href="mailto:rj@rjlogistic.com">
                    <span><Mail size={19} /></span>
                    <div>
                      <small>Email Address</small>
                      <strong>rj@rjlogistic.com</strong>
                    </div>
                  </a>

                  <a href="tel:+917077730658">
                    <span><Phone size={19} /></span>
                    <div>
                      <small>Phone Number</small>
                      <strong>+91 7077730658</strong>
                    </div>
                  </a>

                  <a href="tel:+917894461992">
                    <span><Phone size={19} /></span>
                    <div>
                      <small>Alternative Phone</small>
                      <strong>+91 7894461992</strong>
                    </div>
                  </a>

                  <div className={styles.contactAddress}>
                    <span><MapPin size={19} /></span>
                    <div>
                      <small>Registered Office</small>
                      <strong>
                        At-N4/320F, IRC Village, Nayapalli,
                        Bhubaneswar, Khurda, Odisha, PIN 751015
                      </strong>
                    </div>
                  </div>
                </div>

                <div className={styles.grievanceBox}>
                  <strong>Grievance Contact</strong>
                  <p>
                    Designated Contact Details
                  </p>
                </div>

                <div className={styles.officeHours}>
                  <Clock size={18} />
                  <span>Office Hours:</span>
                  <strong>10:00 AM – 7:00 PM</strong>
                </div>
              </article>

              {/* BOTTOM NOTE */}
              <div className={styles.bottomNote}>
                <ShieldCheck size={22} />
                <p>
                  Your privacy is important to us. Thank you for trusting
                  RJ Logistic Private Limited with your logistics and
                  transportation requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
           
        </>
    );
};

export default page;
