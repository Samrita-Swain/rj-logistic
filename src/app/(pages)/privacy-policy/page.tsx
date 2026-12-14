
import type { Metadata } from "next";
import React from "react";
import DefaultBanner from '@/features/default-banner/DefaultBanner';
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

import "@/assets/css/privacy-policy.css";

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

const PrivacyPolicyPage: React.FC = () => {
  return (
    <main className="privacyPage">

      {/* HERO SECTION */}
       <DefaultBanner title='Privacy Policy' />

      {/* INTRODUCTION SECTION */}
      <section className="introSection">
        <div className="container">
          <div className="introCard">

            <div className="introIcon">
              <ShieldCheck size={32} />
            </div>

            <div>
              <span className="section-title__tagline mb-3">
                PRIVACY & DATA PROTECTION
              </span>

              <h2 className="section-title__title mb-2">
                Your Information. <br /><span>Our Responsibility.</span>
              </h2>

              <p>
                At RJ Logistic Private Limited, protecting your
                personal information is an important responsibility.
                We are committed to maintaining transparency and
                ensuring that your information is handled responsibly.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* POLICY CONTENT SECTION */}
      <section className="policySection">
        <div className="container">

          <div className="policyContent">

            {/* CONTENT HEADER */}
            <div className="policyTop">
              <div>
                <span className="section-title__tagline mb-3">
                  RJ LOGISTIC PRIVATE LIMITED
                </span>

                <h2 className="section-title__title">Our Privacy Commitment</h2>
              </div>

              <div className="policyBadge">
                <ShieldCheck size={17} />
                <span>Privacy & Protection</span>
              </div>
            </div>

            {/* DYNAMIC POLICY SECTIONS */}
            {policySections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  className="policyCard"
                  id={section.id}
                  key={section.id}
                >
                  <div className="policyHeading">

                    <div className="policyIcon">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <div className="policyTitle">
                      <span>
                        {section.number}
                      </span>

                      <h3>{section.title}</h3>
                    </div>

                  </div>

                  <div className="policyText">
                    {section.content}
                  </div>
                </article>
              );
            })}

            {/* CONTACT SECTION */}
            <article
              className="policyCard"
              id="contact"
            >
              <div className="policyHeading">

                <div className="policyIcon">
                  <FileText size={22} />
                </div>

                <div className="policyTitle">
                  <span>SECTION 11</span>
                  <h3>Contact Us</h3>
                </div>

              </div>

              <div className="policyText">
                <p>
                  For questions, privacy-related requests or
                  grievances, please contact our team using
                  the details below.
                </p>
              </div>

              {/* CONTACT DETAILS */}
              <div className="contactDetails">

                <div className="contactCompany">
                  RJ Logistic Private Limited
                </div>

                <a href="mailto:rj@rjlogistic.com">
                  <span>
                    <Mail size={19} />
                  </span>

                  <div>
                    <small>Email Address</small>
                    <strong>rj@rjlogistic.com</strong>
                  </div>
                </a>

                <a href="tel:+917077730658">
                  <span>
                    <Phone size={19} />
                  </span>

                  <div>
                    <small>Phone Number</small>
                    <strong>+91 7077730658</strong>
                  </div>
                </a>

                <a href="tel:+917894461992">
                  <span>
                    <Phone size={19} />
                  </span>

                  <div>
                    <small>Alternative Phone</small>
                    <strong>+91 7894461992</strong>
                  </div>
                </a>

                <div className="contactAddress">
                  <span>
                    <MapPin size={19} />
                  </span>

                  <div>
                    <small>Registered Office</small>

                    <strong>
                      At-N4/320F, IRC Village, Nayapalli,
                      Bhubaneswar, Khurda, Odisha, PIN 751015
                    </strong>
                  </div>
                </div>

              </div>

              {/* GRIEVANCE CONTACT */}
              <div className="grievanceBox">
                <strong>Grievance Contact</strong>
                <p>
                  Designated Contact Details
                </p>
              </div>

              {/* OFFICE HOURS */}
              <div className="officeHours">
                <Clock size={18} />
                <span>Office Hours:</span>
                <strong>10:00 AM – 7:00 PM</strong>
              </div>

            </article>

            {/* BOTTOM NOTE */}
            <div className="bottomNote">
              <ShieldCheck size={23} />

              <p>
                Your privacy is important to us. Thank you for
                trusting RJ Logistic Private Limited with your
                logistics and transportation requirements.
              </p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default PrivacyPolicyPage;
