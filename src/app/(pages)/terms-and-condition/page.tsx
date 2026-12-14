
import type { Metadata } from "next";
import React from "react";
import DefaultBanner from '@/features/default-banner/DefaultBanner';
import Link from "next/link";

import {
  ShieldCheck,
  Truck,
  Globe,
  FileText,
  UserCheck,
  CreditCard,
  RefreshCw,
  Copyright,
  Scale,
  CloudLightning,
  ExternalLink,
  LockKeyhole,
  Gavel,
  Edit,
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";

import "@/assets/css/privacy-policy.css";

export const metadata: Metadata = {
  title: "Terms & Conditions | RJ Logistic Private Limited",
  description:
    "Read the Terms and Conditions of RJ Logistic Private Limited governing the use of our website and logistics and transportation services.",
};

const termsSections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    icon: ShieldCheck,
    content: (
      <p>
        Welcome to RJ Logistic Private Limited. These Terms and Conditions
        govern the access and use of our website and information relating
        to our logistics and transportation services. By accessing or
        using this website, you agree to comply with these Terms and
        Conditions.
      </p>
    ),
  },
  {
    id: "services",
    number: "02",
    title: "Services",
    icon: Truck,
    content: (
      <p>
        RJ Logistic Private Limited provides logistics, transportation,
        and related business solutions. All services are subject to
        availability, operational feasibility, applicable regulations,
        and mutually agreed contractual terms.
      </p>
    ),
  },
  {
    id: "website-usage",
    number: "03",
    title: "Website Usage",
    icon: Globe,
    content: (
      <>
        <p>
          Users agree to use this website only for lawful purposes and
          must not:
        </p>
        <ul>
          <li>Provide false or misleading information.</li>
          <li>Engage in fraudulent or unlawful activities.</li>
          <li>Attempt unauthorised access to website systems.</li>
          <li>Disrupt or interfere with website functionality.</li>
          <li>
            Misuse company information, branding, or intellectual property.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "enquiries",
    number: "04",
    title: "Service Enquiries and Quotations",
    icon: FileText,
    content: (
      <p>
        Submitting an enquiry through our website does not constitute a
        confirmed service agreement. All quotations, pricing, service
        commitments, and operational arrangements are subject to
        confirmation and mutual agreement between the Company and the
        customer.
      </p>
    ),
  },
  {
    id: "responsibilities",
    number: "05",
    title: "Customer Responsibilities",
    icon: UserCheck,
    content: (
      <>
        <p>Customers are responsible for:</p>
        <ul>
          <li>Providing accurate shipment and delivery information.</li>
          <li>Providing necessary documentation.</li>
          <li>
            Ensuring compliance with applicable transportation regulations.
          </li>
          <li>
            Disclosing relevant information about the nature of goods
            being transported.
          </li>
          <li>
            Fulfilling agreed contractual and payment obligations.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "pricing",
    number: "06",
    title: "Pricing and Payment",
    icon: CreditCard,
    content: (
      <p>
        Service charges, payment schedules, applicable taxes, and other
        commercial terms shall be governed by the respective quotations,
        invoices, or service agreements.
      </p>
    ),
  },
  {
    id: "cancellation",
    number: "07",
    title: "Cancellation and Refunds",
    icon: RefreshCw,
    content: (
      <p>
        Cancellation, rescheduling, and refund requests shall be handled
        in accordance with the applicable service agreement and legal
        requirements.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    number: "08",
    title: "Intellectual Property Rights",
    icon: Copyright,
    content: (
      <p>
        The website content, including text, logos, graphics, images,
        designs, and branding, is owned by or licensed to RJ Logistic
        Private Limited. Unauthorised reproduction, modification,
        distribution, or commercial use of such content is prohibited
        without appropriate permission.
      </p>
    ),
  },
  {
    id: "liability",
    number: "09",
    title: "Limitation of Liability",
    icon: Scale,
    content: (
      <p>
        To the extent permitted by applicable law, RJ Logistic Private
        Limited shall not be liable for losses arising solely from the
        misuse of this website or reliance on general website information.
        Liability relating to logistics and transportation services shall
        be governed by the applicable service agreements and statutory
        requirements. Nothing in these Terms excludes liability that
        cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: "force-majeure",
    number: "10",
    title: "Force Majeure",
    icon: CloudLightning,
    content: (
      <p>
        The Company may be unable to fulfil certain obligations due to
        circumstances beyond its reasonable control, including natural
        disasters, extreme weather, government restrictions, strikes,
        road closures, or other unforeseen events. Such circumstances
        shall be addressed in accordance with applicable laws and
        contractual terms.
      </p>
    ),
  },
  {
    id: "third-party",
    number: "11",
    title: "Third-Party Websites",
    icon: ExternalLink,
    content: (
      <p>
        Our website may contain links to third-party websites for
        informational purposes. The Company is not responsible for
        their content, availability, or practices.
      </p>
    ),
  },
  {
    id: "privacy",
    number: "12",
    title: "Privacy Policy",
    icon: LockKeyhole,
    content: (
      <p>
        The collection and processing of personal information are
        governed by our Privacy Policy, available on this website.
      </p>
    ),
  },
  {
    id: "governing-law",
    number: "13",
    title: "Governing Law and Jurisdiction",
    icon: Gavel,
    content: (
      <p>
        These Terms and Conditions shall be governed by the applicable
        laws of India. Any disputes shall be subject to the jurisdiction
        of competent courts, as determined by applicable laws and
        relevant contractual agreements.
      </p>
    ),
  },
  {
    id: "amendments",
    number: "14",
    title: "Amendments",
    icon: Edit,
    content: (
      <p>
        RJ Logistic Private Limited reserves the right to update these
        Terms and Conditions from time to time, subject to applicable
        laws. Updated Terms and Conditions will be published on this
        website.
      </p>
    ),
  },
];

const TermsConditionsPage: React.FC = () => {
  return (
    <main className="privacyPage">

      {/* HERO SECTION */}
       <DefaultBanner title='Terms & Conditions' />

      {/* INTRODUCTION SECTION */}
      <section className="introSection">
        <div className="container">

          <div className="introCard">

            <div className="introIcon">
              <ShieldCheck size={32} />
            </div>

            <div>
              <span className="section-title__tagline mb-3">
                TERMS & LEGAL INFORMATION
              </span>

              <h2 className="section-title__title mb-3">
                Clear Terms. <br /><span> Trusted Partnerships.</span>
              </h2>

              <p>
                At RJ Logistic Private Limited, we believe in
                transparent business relationships and responsible
                service practices. These Terms and Conditions explain
                the guidelines and responsibilities associated with
                using our website and services.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* TERMS CONTENT SECTION */}
      <section className="policySection">
        <div className="container">

          <div className="policyContent">

            {/* CONTENT HEADER */}
            <div className="policyTop">

              <div>
                <span className="section-title__tagline mb-3">
                  RJ LOGISTIC PRIVATE LIMITED
                </span>

                <h2 className="section-title__title">Our Terms & Conditions</h2>
              </div>

              <div className="policyBadge">
                <ShieldCheck size={17} />
                <span>Approved by Management</span>
              </div>

            </div>

            {/* DYNAMIC TERMS SECTIONS */}
            {termsSections.map((section) => {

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
                  <span>SECTION 15</span>
                  <h3>Contact Information</h3>
                </div>

              </div>

              <div className="policyText">
                <p>
                  For questions or enquiries regarding these Terms
                  and Conditions, please contact our team using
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
                Thank you for choosing RJ Logistic Private Limited.
                We value your trust and look forward to building
                reliable and professional business relationships.
              </p>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default TermsConditionsPage;
