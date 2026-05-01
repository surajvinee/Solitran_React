import React from 'react';

export default function ContactPage() {
  return (
    <>
{/*══ HERO ══*/}
    <section className="contact-hero">

        <div className="container-lg position-relative">
            <div className="row align-items-center g-4">
                <div className="col-lg-7">
                    <div className="hero-badge"><i className="bi bi-chat-dots-fill"></i>&nbsp;Get In Touch</div>
                    <h1>Let's Start a <em>Conversation</em></h1>
                    <p className="hero-sub mt-3">Ready to reduce your processing costs or upgrade your telecom setup? Our team is here to help — reach out and we'll get back to you promptly.</p>
                    <div className="contact-chips">
                        <a href="tel:6469932442" className="chip"><i className="bi bi-telephone-fill"></i> 646-993-2442</a>
                        <a href="#" className="chip"><i className="bi bi-printer-fill"></i> Fax: 845-272-9009</a>
                        <a href="#" className="chip"><i className="bi bi-geo-alt-fill"></i> 347 5th Ave #1402, NYC</a>
                    </div>
                </div>
                <div className="col-lg-5 text-center">
                    <div className="contact-hero-image-wrap">
                        <img src="/assets/images/contact-support.png" alt="Contact Support" className="contact-hero-image img-fluid" />
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*══ MAIN CONTACT ══*/}
    <section className="contact-main">
        <div className="container-lg">
            <div className="row g-5">

                {/*FORM*/}
                <div className="col-lg-7 fade-up">
                    <div className="section-tag">Send A Message</div>
                    <h2 className="section-heading mb-2">Get In <span>Touch</span></h2>
                    <p className="u-inline-031">Fill in the form below and one of our experts will get back to you within 1 business day.</p>

                    <div className="form-card">
                        <div className="row g-4">
                            <div className="col-sm-6">
                                <label className="form-label">Full Name <span>*</span></label>
                                <input type="text" className="form-control" placeholder="e.g. John Smith" id="fname" />
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label">Email Address <span>*</span></label>
                                <input type="email" className="form-control" placeholder="john@company.com" id="femail" />
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label">Phone Number</label>
                                <input type="tel" className="form-control" placeholder="(646) 000-0000" id="fphone" />
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label">Service Interested In</label>
                                <select className="form-select" id="fservice">
                                    <option value="" disabled>Select a service</option>
                                    <option>Payment Processing & eCommerce</option>
                                    <option>PoS Systems</option>
                                    <option>Telecom Services (Windstream)</option>
                                    <option>Digital Wallet Solutions</option>
                                    <option>General Inquiry</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label">Message <span>*</span></label>
                                <textarea className="form-control" placeholder="Tell us about your business and what you're looking for..." id="fmessage"></textarea>
                            </div>
                            <div className="col-12">
                                <button className="btn-submit" onClick={() => window.handleSubmit?.()}>
                                    <i className="bi bi-send-fill me-2"></i>Send Message
                                </button>
                                <div className="success-msg" id="successMsg">
                                    <i className="bi bi-check-circle-fill"></i>
                                    <p>Message sent! We'll get back to you within 1 business day.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/*INFO SIDEBAR*/}
                <div className="col-lg-5 fade-up delay-2">
                    <div className="section-tag">Contact Details</div>
                    <h2 className="section-heading mb-4">Find <span>Us Here</span></h2>

                    {/*Phone*/}
                    <div className="info-card">
                        <div className="info-icon u-inline-032">
                            <i className="bi bi-telephone-fill u-inline-019"></i>
                        </div>
                        <div>
                            <h5>Phone</h5>
                            <a href="tel:6469932442">646-993-2442</a>
                            <p className="sub">Mon – Fri, 9am – 6pm EST</p>
                        </div>
                    </div>

                    {/*Fax*/}
                    <div className="info-card">
                        <div className="info-icon u-inline-033">
                            <i className="bi bi-printer-fill u-inline-021"></i>
                        </div>
                        <div>
                            <h5>Fax</h5>
                            <p>845-272-9009</p>
                        </div>
                    </div>

                    {/*Address*/}
                    <div className="info-card">
                        <div className="info-icon u-inline-034">
                            <i className="bi bi-geo-alt-fill u-inline-023"></i>
                        </div>
                        <div>
                            <h5>Office Address</h5>
                            <p>347 5th Avenue #1402</p>
                            <p>New York City, NY 10016</p>
                        </div>
                    </div>

                    {/*Support Numbers*/}
                    <div className="support-section">
                        <h4>Network Support Lines</h4>

                        <div className="support-row">
                            <div className="sr-icon"><i className="bi bi-headset"></i></div>
                            <div>
                                <div className="sr-label">Vantiv Worldpay Merchant Support</div>
                                <div className="sr-num">888-208-7231</div>
                            </div>
                        </div>

                        <div className="support-row">
                            <div className="sr-icon"><i className="bi bi-globe"></i></div>
                            <div>
                                <div className="sr-label">Vantiv Worldpay IQ Online Access</div>
                                <div className="sr-num">800-472-3164</div>
                            </div>
                        </div>

                        <div className="support-row">
                            <div className="sr-icon"><i className="bi bi-shield-check"></i></div>
                            <div>
                                <div className="sr-label">Registered ISO</div>
                                <div className="sr-num u-inline-035">Fifth Third Bank, N.A.<br /><span className="u-inline-036">Cincinnati, OH, USA</span></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>

    {/*══ MAP ══*/}
    <section className="map-section py-5">
        <div className="container-lg fade-up">
            <div className="section-tag text-center d-block mb-2">Our Location</div>
            <h2 className="section-heading text-center mb-5">347 5th Avenue, <span>New York City</span></h2>
            <div className="map-wrap">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617!2d-73.98828!3d40.74699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b30eac9f%3A0xaca05ca48ab9e1e3!2s347%205th%20Ave%2C%20New%20York%2C%20NY%2010016!5e0!3m2!1sen!2sus!4v1700000000000"
                    allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        </div>
    </section>
    </>
  );
}
