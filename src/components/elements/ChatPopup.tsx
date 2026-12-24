// "use client";
// import React, { useState } from 'react';

// const ChatPopup: React.FC = () => {
//     const [openChat, setOpenChat] = useState<boolean>(false);

//     const habdleToggle = (value: boolean): void => {
//         setOpenChat(value)
//     }

//     const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
//         e.preventDefault()
//     }

//     return (
//         <>
//             <div className="chat-icon"><button type="button" className="chat-toggler" onClick={() => habdleToggle(true)}><i className="fa fa-comment"></i></button></div>

//             <div id="chat-popup" className={`chat-popup ${openChat ? "popup-visible" : ""}`}>
//                 <div className="popup-inner">
//                     <div className="close-chat" onClick={() => habdleToggle(false)}><i className="fa fa-times"></i></div>
//                     <div className="chat-form">
//                         <p>Please fill out the form below and we will get back to you as soon as possible.</p>
//                         <form className="contact-form-validated" onSubmit={(e) => handleSubmit(e)}>
//                             <div className="form-group">
//                                 <input type="text" name="name" placeholder="Your Name" required={true} />
//                             </div>
//                             <div className="form-group">
//                                 <input type="email" name="email" placeholder="Your Email" required={true} />
//                             </div>
//                             <div className="form-group">
//                                 <textarea name="message" placeholder="Your Text" required={true}></textarea>
//                             </div>
//                             <div className="form-group message-btn">
//                                 <button type="submit" className="thm-btn"> Submit Now
//                                     <span><i className="icon-right-arrow"></i></span>
//                                 </button>
//                             </div>
//                             <div className="result"></div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default ChatPopup;





"use client";

import React from "react";

const ChatPopup: React.FC = () => {

    // Replace with your actual WhatsApp number
    const whatsappNumber = "917077730658";

    const message = "Hello RJ Logistic, I would like to know more about your services.";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="whatsapp-widget">

            <a
                href={whatsappURL}
                className="whatsapp-float"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with RJ Logistic on WhatsApp"
                
            >
                <i className="fab fa-whatsapp"></i>
            </a>

            <span className="whatsapp-tooltip">
                Chat with us on WhatsApp
            </span>

        </div>
    );
};

export default ChatPopup;
