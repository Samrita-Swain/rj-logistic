
import React from "react";
import Image from "next/image";

const clientLogos = [
    {
        id: 1,
        name: "01",
        image: "/assets/clients/01.webp",
    },
    {
        id: 2,
        name: "02",
        image: "/assets/clients/02.webp",
    },
    {
        id: 3,
        name: "03",
        image: "/assets/clients/03.webp",
    },
    {
        id: 4,
        name: "04",
        image: "/assets/clients/04.webp",
    },
    {
        id: 5,
        name: "05",
        image: "/assets/clients/05.webp",
    },
    {
        id: 6,
        name: "06",
        image: "/assets/clients/06.webp",
    },
    {
        id: 7,
        name: "07",
        image: "/assets/clients/07.webp",
    },
    {
        id: 8,
        name: "08",
        image: "/assets/clients/08.webp",
    },
    {
        id: 9,
        name: "09",
        image: "/assets/clients/09.webp",
    },
    {
        id: 10,
        name: "10",
        image: "/assets/clients/10.webp",
    },
    {
        id: 11,
        name: "11",
        image: "/assets/clients/11.webp",
    },
    {
        id: 12,
        name: "12",
        image: "/assets/clients/12.webp",
    },
    {
        id: 13,
        name: "13",
        image: "/assets/clients/13.webp",
    },
    {
        id: 14,
        name: "14",
        image: "/assets/clients/14.webp",
    },
    {
        id: 15,
        name: "15",
        image: "/assets/clients/15.webp",
    },
    {
        id: 16,
        name: "16",
        image: "/assets/clients/16.webp",
    },
    {
        id: 17,
        name: "17",
        image: "/assets/clients/17.webp",
    },
    {
        id: 18,
        name: "18",
        image: "/assets/clients/18.webp",
    },
    {
        id: 19,
        name: "19",
        image: "/assets/clients/19.webp",
    },
];

const ClientLogoCarousel: React.FC = () => {
    return (
        <section className="logoSection">
            <div className="Container">

                <div className="logoTrackWrapper">
                    <div className="logoTrack">

                        {/* Original Logos */}
                        {clientLogos.map((client) => (
                            <div
                                className="logoItem"
                                key={client.id}
                            >
                                <Image
                                    src={client.image}
                                    alt={client.name}
                                    width={180}
                                    height={90}
                                    className="logoImage"
                                    priority={client.id <= 4}
                                />
                            </div>
                        ))}

                        {/* Duplicate Logos for Infinite Loop */}
                        {clientLogos.map((client) => (
                            <div
                                className="logoItem"
                                key={`duplicate-${client.id}`}
                                aria-hidden="true"
                            >
                                <Image
                                    src={client.image}
                                    alt=""
                                    width={180}
                                    height={90}
                                    className="logoImage"
                                />
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ClientLogoCarousel;
