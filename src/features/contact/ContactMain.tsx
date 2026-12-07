import FadeInAdvanced from "@/components/elements/FadeInAdvanced";

const ContactMain = () => {

    return (
        <>
            <section className="contact-info">
                <div className="container">
                    <div className="row">
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-3 col-lg-6">
                            <FadeInAdvanced
                                variant={'fadeInLeft'}
                                delay={100}
                            >
                                <div className="contact-info__single">
                                    <div className="contact-info__icon">
                                        <span className="icon-phone-call"></span>
                                    </div>
                                    <p>Contact Us</p>
                                    <h5><a href="tel:+917077730658">+91 7077730658</a></h5>
                                    <h5><a href="tel:+917894461992">+91 7894461992</a></h5>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        {/*Contact Two Single End*/}
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-3 col-lg-6">
                            <FadeInAdvanced
                                variant={'fadeInUp'}
                                delay={200}
                            >
                                <div className="contact-info__single">
                                    <div className="contact-info__icon">
                                        <span className="icon-email"></span>
                                    </div>
                                    <p>Mail Us</p>
                                    <h5><a href="mailto:rj@rjlogistic.com">rj@rjlogistic.com</a></h5>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        {/*Contact Two Single End*/}
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-3 col-lg-6">
                            <FadeInAdvanced
                                variant={'fadeInRight'}
                                delay={300}
                            >
                                <div className="contact-info__single">
                                    <div className="contact-info__icon">
                                        <span className="icon-24-hours-service"></span>
                                    </div>
                                    <p>Working Hours</p>
                                    <h5>Monday - Sunday
                                        <br /> 10:00 AM - 7:00 PM</h5>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        {/*Contact Two Single End*/}
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-3 col-lg-6">
                            <FadeInAdvanced
                                variant={'fadeInRight'}
                                delay={400}
                            >
                                <div className="contact-info__single">
                                    <div className="contact-info__icon">
                                        <span className="icon-location1"></span>
                                    </div>
                                    <p>Our Office Location</p>
                                    <h5>N4/320F, IRC Village, Nayapalli,
Bhubaneswar, Odisha - 751015</h5>
                                </div>
                            </FadeInAdvanced>
                        </div>
                        {/*Contact Two Single End*/}
                    </div>
                </div>
            </section>
            <section className="contact-page">
                <div className="container">
                    <div className="contact-page__inner">
                        <div className="row">
                            <div className="col-xl-6">
                                <div className="contact-page__left">
                                     <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.289239623108!2d85.80968041017987!3d20.288291581103454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d3e7b1beaf%3A0xedefc12c160d221!2sN-4%2C%20near%20gastero%20clinic%2C%20IRC%20Village%2C%20Nayapalli%2C%20Bhubaneswar%2C%20Odisha%20751015!5e0!3m2!1sen!2sin!4v1796640325277!5m2!1sen!2sin"
      width="100%"
      height="450"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title="Our Location - Google Maps"
    />
                                </div>
                            </div>
                            <div className="col-xl-6">
                                <div className="contact-page__right">
                                    <h3 className="contact-page__form-title">Get A Free Quote</h3>
                                    <form className="contact-form-validated contact-page__form">
                                        <div className="row">
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" name="name" placeholder="Your name" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="email" name="email" placeholder="Your Email" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" placeholder="Phone" name="phone" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" placeholder="Subject" name="subject" />
                                                </div>
                                            </div>
                                            <div className="col-xl-12">
                                                <div className="contact-page__input-box text-message-box">
                                                    <textarea name="message" placeholder="Messege" ></textarea>
                                                </div>
                                                <div className="contact-page__btn-box">
                                                    <button type="submit" className="footer-widget__newsletter-btn thm-btn">Send
                                                        A Message
                                                        <span><i className="icon-right-arrow"></i></span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="result"></div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default ContactMain;