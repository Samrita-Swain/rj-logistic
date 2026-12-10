
"use client";

import React from "react";
import {
  Cog,
  CarFront,
  Factory,
  Building2,
  Zap,
  Armchair,
  Leaf,
  Fuel,
  FlaskConical,
  Boxes,
  HeartPulse,
  ChartColumnIncreasing,
  ShoppingBag,
  Mountain,
  Wrench,
  Lightbulb,
  Package,
  Sprout,
  Shirt,
  Truck,
} from "lucide-react";
import TextAnimation from '@/components/elements/TextAnimation';
import type { LucideIcon } from "lucide-react";

interface Industry {
  id: number;
  title: string;
  icon: LucideIcon;
}

const industries: Industry[] = [
  { id: 1, title: "Machinery", icon: Cog },
  { id: 2, title: "Automotive", icon: CarFront },
  { id: 3, title: "OEM / Automobile", icon: Factory },
  { id: 4, title: "Infrastructure", icon: Building2 },
  { id: 5, title: "Electric & Electronics", icon: Zap },
  { id: 6, title: "Consumer Durables", icon: Armchair },
  { id: 7, title: "Natural Rubber Supplier", icon: Leaf },
  { id: 8, title: "Oil & Gas", icon: Fuel },
  { id: 9, title: "Chemicals", icon: FlaskConical },
  { id: 10, title: "Materials", icon: Boxes },
  { id: 11, title: "Pharmaceutical", icon: HeartPulse },
  { id: 12, title: "FMCG / FMCD", icon: ChartColumnIncreasing },
  { id: 13, title: "Retail and Footwear", icon: ShoppingBag },
  { id: 14, title: "Minerals, Ores & Concentrate", icon: Mountain },
  { id: 15, title: "Metal & Mining", icon: Wrench },
  { id: 16, title: "Energy", icon: Lightbulb },
  { id: 17, title: "Paper & Packaging", icon: Package },
  { id: 18, title: "Tyre & Rubber", icon: Truck },
  { id: 19, title: "Agro Products", icon: Sprout },
  { id: 20, title: "Textiles", icon: Shirt },
];

const IndustriesServed: React.FC = () => {
  return (
    <section className="industriesSection">
      <div className="container">
        <div className="section-title text-center sec-title-animation animation-style1">
                                       <div className="section-title__tagline-box">
                                           <h6 className="section-title__tagline">OUR INDUSTRY EXPERTISE</h6>       
                                       </div>
                                       <h3 className="section-title__title">
                                           <TextAnimation animationStyle="style1">
                                            Industries <span>We Serve</span>
                                           </TextAnimation>
                                       </h3>
                                       <p className="sectionDescription">
            We cater to a wide range of industries with tailored
            logistics and transportation solutions.
          </p>
                                   </div>

          
      

        {/* Industry Cards */}
        <div className="industriesGrid">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                className="industryCard"
                key={industry.id}
              >
                <div className="iconWrapper">
                  <Icon
                    size={27}
                    strokeWidth={1.8}
                    className="industryIcon"
                  />
                </div>

                <h3 className="industryTitle">
                  {industry.title}
                </h3>

                <span className="cardAccent"></span>
              </div>
            );
          })}
        </div>

        {/* Bottom Content */}
        <div className="bottomContent">
          <div className="bottomLine"></div>

          <p>
            Delivering reliable, safe and efficient logistics
            solutions across diverse industrial sectors.
          </p>

          <div className="bottomLine"></div>
        </div>

     </div>
    </section>
  );
};

export default IndustriesServed;
