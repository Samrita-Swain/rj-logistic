
"use client";

import { useEffect, useRef } from "react";

import {
  ShieldCheck,
  Pickaxe,
  TrainFront,
  FileCheck,
  Mountain,
  Factory,
  Zap,
  Building2,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
  Eye,
  Handshake,
  Truck,
  MapPinned,
  Gauge,
  Warehouse,
} from "lucide-react";

import TextAnimation from "@/components/elements/TextAnimation";

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "Reliable handling and delivery of every consignment.",
  },
  {
    icon: CheckCircle2,
    title: "Safety First",
    description: "Prioritizing safe and secure transportation operations.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Maintaining transparency throughout every operation.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Promoting responsible and sustainable logistics practices.",
  },
  {
    icon: Handshake,
    title: "Client Commitment",
    description: "Building lasting relationships through dependable service.",
  },
];

const specializedServices = [
  {
    icon: Truck,
    number: "01",
    title: "Bulk Cargo Transportation",
    items: [
      "Iron Ore",
      "Coal",
      "Manganese",
      "Bauxite",
      "Other Industrial Minerals",
    ],
  },
  {
    icon: Pickaxe,
    number: "02",
    title: "Mining Logistics",
    items: [
      "Industrial & multimodal transport from mines",
      "Ore rail and road handling",
      "In-plant logistics",
    ],
  },
  {
    icon: TrainFront,
    number: "03",
    title: "Rail & Road Integration",
    items: [
      "Rail-side loading",
      "Wagon loading",
      "Road-rail & last-mile connectivity",
      "Coordination with Indian Railways",
    ],
  },
  {
    icon: Warehouse,
    number: "04",
    title: "Warehousing & Stockyard",
    items: [
      "Storage near ports and mines",
      "Rake / stockyard management",
      "Truck handling and unloading",
    ],
  },
  {
    icon: FileCheck,
    number: "05",
    title: "Documentation & Compliance",
    items: [
      "Mineral transport permits",
      "Transit documentation",
      "Environmental & safety compliance",
    ],
  },
];

const industries = [
  {
    icon: Pickaxe,
    title: "Mining",
    description: "Reliable transportation of minerals and raw materials.",
  },
  {
    icon: Factory,
    title: "Steel & Metallurgy",
    description: "Efficient movement of industrial materials for steel production.",
  },
  {
    icon: Zap,
    title: "Power & Energy",
    description: "Dependable bulk cargo movement for energy operations.",
  },
  {
    icon: Building2,
    title: "Cement & Construction",
    description: "Seamless transportation supporting infrastructure development.",
  },
];

const fleetinfrastructure = [
  {
    icon: Truck,
    title: "4000+ Heavy-Duty Trucks & Trailers",
    description: "250+ Associate Partners and 50+ Business Partners",
  },
  {
    icon: MapPinned,
    title: "Bulk Tipper Trucks with GPS Tracking",
    description: "Real-time vehicle tracking and fleet monitoring.",
  },
  {
    icon: Gauge,
    title: "Load Monitoring & Fuel Efficiency Systems",
    description: "Smart monitoring for efficient transportation operations.",
  },
  {
    icon: Warehouse,
    title: "Strategic Hubs Near Mining Belts & Industrial Zones",
    description: "Strategically located infrastructure for seamless logistics.",
  },
];

export default function LogisticsOverview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll<HTMLElement>(
      [
        ".rj-section-heading",
        ".rj-block-heading",
        ".rj-value-item",
        ".rj-service-card",
        ".rj-industry-card",
        ".rj-fleet-card",
      ].join(",")
    );
section
  .querySelectorAll<SVGElement>(
    "svg path, svg circle, svg rect, svg line, svg polyline, svg polygon, svg ellipse"
  )
  .forEach((shape) => shape.setAttribute("pathLength", "1"));
    elements.forEach((element) => {
      element.classList.add("rj-animate");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;

            element.classList.add("rj-show");

            observer.unobserve(element);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="rj-overview process-one"
      style={{ background: "#fff" }}
    >
      <div className="container">

        {/* SECTION INTRO */}
        <div className="rj-section-heading">

          <div className="section-title__tagline-box">
            <h6 className="section-title__tagline">OUR EXPERTISE</h6>
          </div>

          <h3 className="section-title__title">
            Logistics Solutions Built on<br />
            <span>Trust & Excellence.</span>
          </h3>

          <p>
            Delivering dependable transportation, mining logistics and
            integrated supply chain solutions across India.
          </p>
        </div>

        {/* CORE VALUES */}
        <div className="rj-values-section">

          <div className="rj-block-heading">
            <div>
              <div className="section-title__tagline-box">
                <h6 className="section-title__tagline">
                  WHAT DRIVES US
                </h6>
              </div>

              <h3 className="section-title__title">
                Our Core
                <span> Values</span>
              </h3>
            </div>

            <span className="rj-block-number">01 / VALUES</span>
          </div>

          <div className="rj-values-grid">
            {coreValues.map((item) => {
              const Icon = item.icon;

              return (
                <div className="rj-value-item" key={item.title}>
                  <div className="rj-value-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SPECIALIZED SERVICES */}
        <div className="rj-services-section">

          <div className="rj-block-heading">
            <div>
              <div className="section-title__tagline-box">
                <h6 className="section-title__tagline">
                  WHAT WE DO
                </h6>
              </div>

              <h3 className="section-title__title">
                Our Specialized
                <span> Services</span>
              </h3>
            </div>

            <span className="rj-block-number">02 / SERVICES</span>
          </div>

          <div className="rj-services-grid">
            {specializedServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="rj-service-card"
                  key={service.number}
                >
                  <div className="rj-service-top">
                    <div className="rj-service-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="rj-service-number">
                      {service.number}
                    </span>
                  </div>

                  <h4>{service.title}</h4>

                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>
                        <span className="rj-list-dot" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* INDUSTRIES */}
        <div className="rj-industries-section rj-services-section">

          <div className="rj-block-heading">
            <div>
              <div className="section-title__tagline-box">
                <h6 className="section-title__tagline">
                  OUR INDUSTRY FOCUS
                </h6>
              </div>

              <h3 className="section-title__title">
                Industries We
                <span> Serve</span>
              </h3>
            </div>

            <span className="rj-block-number">03 / INDUSTRIES</span>
          </div>

          <div className="rj-industries-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <div className="rj-industry-card" key={industry.title}>
                  <span className="rj-industry-index">
                    0{index + 1}
                  </span>

                  <div className="rj-industry-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h4>{industry.title}</h4>

                  <p>{industry.description}</p>

                  <div className="rj-industry-line" />
                </div>
              );
            })}
          </div>
        </div>

        {/* FLEET & INFRASTRUCTURE */}
        <div className="rj-values-section rj-fleet-section">

          <div className="rj-block-heading">
            <div>
              <h3 className="section-title__title">
                <span>Fleet & Infrastructure</span>
              </h3>
            </div>

            <span className="rj-block-number">
              04 / INFRASTRUCTURE
            </span>
          </div>

          <div className="rj-fleet-grid">
            {fleetinfrastructure.map((item) => {
              const Icon = item.icon;

              return (
                <div className="rj-fleet-card" key={item.title}>

                  <div className="rj-fleet-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <div className="rj-fleet-content">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
