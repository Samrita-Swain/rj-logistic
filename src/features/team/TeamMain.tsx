
"use client";

import React, { useEffect, useState } from 'react';

import Team11 from "@/assets/images/team/Mr.Arun-Jaiswal.webp";
import Team12 from "@/assets/images/team/Mrs.Jyoti-Jaiswal.webp";
import Team13 from "@/assets/images/team/Sangram-Sahoo.webp";
import Team14 from "@/assets/images/team/SajadYousuf.webp";
import Team15 from "@/assets/images/team/Baban-Parida.webp";
// import Team21 from '@/assets/images/team/team-2-1.jpg';
import Team22 from "@/assets/images/team/Amit-Baranwal.webp";
import Team23 from "@/assets/images/team/Md.Ansarul-Haque.webp";

import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

type TeamMember = {
    id: number;
    name: string;
    role: string;
    image: string | StaticImageData;
    description: string;
    socials: {
        facebook: string;
        twitter: string;
        instagram: string;
    };
};

const teamData: TeamMember[] = [
    {
        id: 1,
        name: "Mr. Amit Baranwal",
        role: "CFO",
        image: Team22,
        description: "A visionary leader with over two decades of experience in the logistics industry. Mr. Jaiswal is known for building efficient systems, fostering strong client relationships, and steering strategic growth with a deep commitment to operational excellence.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 2,
        name: "Mr. Arun Jaiswal",
        role: "Director",
        image: Team11,
        description: "A visionary leader with over two decades of experience in the logistics industry. Mr. Jaiswal is known for building efficient systems, fostering strong client relationships, and steering strategic growth with a deep commitment to operational excellence.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 3,
        name: "Mrs. Jyoti Jaiswal",
        role: "Director",
        image: Team12,
        description: "An innovation-driven strategist passionate about process improvement and digital transformation. Mrs. Jaiswal brings a unique blend of business acumen and people-centric leadership, ensuring sustainable growth and operational agility.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 4,
        name: "Mr. Sangram Sahoo",
        role: "Chief Executive Officer (CEO)",
        image: Team13,
        description: "Steering RJ Logistic Pvt. Ltd. toward growth with strategic leadership and a vision for excellence.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 5,
        name: "Md. Ansarul Haque",
        role: "Hr Head",
        image: Team23,
        description: "Steering RJ Logistic Pvt. Ltd. toward growth with strategic leadership and a vision for excellence.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 6,
        name: "Sajad Yousuf",
        role: "Senior Manager - Operation Head",
        image: Team14,
        description: "Focused on execution and process optimization, playing a vital role in our logistics ecosystem.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    {
        id: 7,
        name: "Mr. Baban Parida",
        role: "Senior Manager - Finance & Accounts",
        image: Team15,
        description: "Managing financial operations with precision, ensuring compliance and fiscal responsibility.",
        socials: { facebook: "#", twitter: "#", instagram: "#" }
    },
    // {
    //     id: 8,
    //     name: "Manish Jaiswal",
    //     role: "Logistic Manager",
    //     image: Team21,
    //     description: "Ensuring smooth logistical operations and efficient coordination across departments.",
    //     socials: { facebook: "#", twitter: "#", instagram: "#" }
    // },
    // {
    //     id: 9,
    //     name: "Pranaya Kumar Ghana",
    //     role: "Logistic Manager",
    //     image: Team21,
    //     description: "A key contributor to our delivery efficiency and operational excellence.",
    //     socials: { facebook: "#", twitter: "#", instagram: "#" }
    // },
];

const TeamMain: React.FC = () => {

    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    // Close popup on Escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedMember(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    // Prevent background scrolling
    useEffect(() => {
        document.body.style.overflow = selectedMember ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedMember]);

    return (
        <>
            <section className="team-page">
                <div className="container">
                    <div className="row">
                        {teamData.map((member: TeamMember) => (
                            <div key={member.id} className="col-xl-3 col-lg-6 col-md-6">
                                <div className="team-two__single">
                                    <div className="team-two__img-box">
                                        <div className="team-two__img">

                                            {/* Image click opens popup */}
                                            <div
                                                onClick={() => setSelectedMember(member)}
                                                style={{ cursor: "pointer" }}
                                            >
                                                <Image
                                                    src={member.image}
                                                    width={300}
                                                    height={300}
                                                    alt={member.name}  style={{
    objectFit: "cover",
    width: "100%",
    height: "300px",
  }}
                                                />
                                            </div>

                                            <div className="team-two__social">
                                                <Link href="#" onClick={(e) => e.preventDefault()}><i className="fab fa-facebook-f"></i></Link>
                                                <Link href="#" onClick={(e) => e.preventDefault()}><i className="fab fa-twitter"></i></Link>
                                
                                                <Link href="#" onClick={(e) => e.preventDefault()}><i className="fab fa-instagram"></i></Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="team-two__content">
                                        <h3 className="team-two__name">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedMember(member)}
                                                style={{
                                                    border: "none",
                                                    background: "transparent",
                                                    color: "inherit",
                                                    padding: 0,
                                                    font: "inherit",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                {member.name}
                                            </button>
                                        </h3>

                                        <p className="team-two__sub-title">{member.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Member Popup */}
            {selectedMember && (
                <div
                    className="team-member-modal-overlay"
                    onClick={() => setSelectedMember(null)}
                >
                    <div
                        className="team-member-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="team-member-modal-close"
                            onClick={() => setSelectedMember(null)}
                            aria-label="Close popup"
                        >
                            &times;
                        </button>

                        <div className="team-member-modal-content">

                            <div className="team-member-modal-image">
                                <Image
                                    src={selectedMember.image}
                                    width={400}
                                    height={450}
                                    alt={selectedMember.name}
                                />
                            </div>

                            <div className="team-member-modal-info">
                                <h3>{selectedMember.name}</h3>

                                <span className="team-member-modal-role">
                                    {selectedMember.role}
                                </span>

                                <p>{selectedMember.description}</p>

                                <div className="team-member-modal-social">
                                    {selectedMember.socials.facebook !== "#" && (
                                        <a href={selectedMember.socials.facebook} target="_blank" rel="noreferrer">
                                            <i className="fab fa-facebook-f"></i>
                                        </a>
                                    )}
                                    {selectedMember.socials.twitter !== "#" && (
                                        <a href={selectedMember.socials.twitter} target="_blank" rel="noreferrer">
                                            <i className="fab fa-twitter"></i>
                                        </a>
                                    )}
                                    
                                    {selectedMember.socials.instagram !== "#" && (
                                        <a href={selectedMember.socials.instagram} target="_blank" rel="noreferrer">
                                            <i className="fab fa-instagram"></i>
                                        </a>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* Only popup-specific CSS */}
            <style jsx global>{`
                .team-member-modal-overlay {
                    position: fixed;
                    inset: 0;
                    z-index: 999999;
                    background: rgba(0, 0, 0, 0.75);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    overflow-y: auto;
                }

                .team-member-modal {
                    position: relative;
                    width: 100%;
                    max-width: 800px;
                    background: #fff;
                    border-radius: 5px;
                    overflow: hidden;
                    animation: teamModalOpen 0.3s ease;
                }

                .team-member-modal-close {
                    position: absolute;
                    top: 12px;
                    right: 12px;
                    z-index: 5;
                    width: 38px;
                    height: 38px;
                    border: none;
                    border-radius: 50%;
                    background: #1a4797;
                    color: #fff;
                    font-size: 27px;
                    cursor: pointer;
                }

                .team-member-modal-content {
                    display: flex;
                    align-items: stretch;
                }

                .team-member-modal-image {
                    width: 42%;
                    background: #f5f5f5;
                }

                .team-member-modal-image img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    min-height: 400px;
                    object-fit: cover;
                }

                .team-member-modal-info {
                    width: 58%;
                    padding: 55px 40px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }

                .team-member-modal-info h3 {
                    font-size: 28px;
                    line-height: 1.3;
                    margin: 0 0 10px;
                    color: #222;
                }

                .team-member-modal-role {
                    color: #f27d02;
                    font-size: 16px;
                    font-weight: 600;
                }

                .team-member-modal-info p {
                    margin-top: 22px;
                    margin-bottom: 0;
                    color: #666;
                    font-size: 15px;
                    line-height: 1.8;
                }

                .team-member-modal-social {
                    display: flex;
                    gap: 10px;
                    margin-top: 22px;
                }

                .team-member-modal-social a {
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid #ddd;
                    border-radius: 50%;
                    color: #1a4797;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }

                .team-member-modal-social a:hover {
                    background: #1a4797;
                    color: #fff;
                    border-color: #1a4797;
                }

                @keyframes teamModalOpen {
                    from {
                        opacity: 0;
                        transform: translateY(15px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @media (max-width: 767px) {
                    .team-member-modal-content {
                        flex-direction: column;
                    }

                    .team-member-modal-image {
                        width: 100%;
                        height: 260px;
                    }

                    .team-member-modal-image img {
                        height: 260px;
                        min-height: 260px;
                        object-position: center 25%;
                    }

                    .team-member-modal-info {
                        width: 100%;
                        padding: 25px 22px 30px;
                    }

                    .team-member-modal-info h3 {
                        font-size: 23px;
                        padding-right: 25px;
                    }
                }
            `}</style>
        </>
    );
};

export default TeamMain;
