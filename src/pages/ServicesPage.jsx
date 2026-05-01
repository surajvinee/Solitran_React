import React from 'react';

export default function ServicesPage() {
  return (
    <>
{/*HERO SECTION*/}
    <section className="services-hero mt-5">
        <div className="container-lg position-relative u-inline-056">
            <div className="row align-items-center">
                <div className="col-lg-7">
                    <h1 className="mb-20">Our Comprehensive <em>Services</em></h1>
                    <p className="mb-0">Streamlined solutions for payment processing, eCommerce, and telecommunications. Partner with us for modern, reliable services.</p>
                </div>
                <div className="col-lg-5 text-center">
                    <div className="contact-hero-image-wrap">
                        <img src="/assets/images/services.png" alt="Contact Support" className="contact-hero-image img-fluid" />
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*SERVICES SECTION*/}
    <section className="services-section py-5">
        <div className="container">
            <div className="row g-4">
                {/*eCommerce*/}
                <div className="col-md-6 mb-4">
                    <div className="service-card h-100">
                        <div className="service-img">
                            <img src="/assets/images/merchant.jpg" title="Merchant Services" />
                        </div>
                        <div className="service-content">
                            <h4>Payment Processing & eCommerce</h4>
                            <ul className="service-features">
                                <li>Solitran makes card processing easier,so you can offer cardholders the products they want and need.</li>
                                <li>We offer merchant eCommerce solutions designed to help you simplify digital card acceptance and drive profitable.</li>
                                <li>Solitran offers the latest in technology to support your processing activities—and best-in-class tools to help you analyze your data and provide excellent service to your cardholders.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/*Windstream*/}
                <div className="col-md-6 mb-4">
                    <div className="service-card h-100">
                        <div className="service-img">
                            <img src="/assets/images/telecom.jpg" title="Telecom Services" />
                        </div>
                        <div className="service-content">
                            <h4>Windstream Telecommunication Services
                            </h4>
                            <ul className="service-features">
                                <li>Solitran makes card processing easier,so you can offer cardholders the products they want and need.</li>
                                <li>We offer merchant eCommerce solutions designed to help you simplify digital card acceptance and drive profitable.</li>
                                <li>Solitran offers the latest in technology to support your processing activities—and best-in-class tools to help you analyze your data and provide excellent service to your cardholders.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*PROCESS SECTION*/}
    <section className="process-section">
        <div className="container-lg">
            <h2>Our Simple Process</h2>
            <div className="row g-5">
                <div className="col-lg-3 col-md-6">
                    <div className="process-step">
                        <div className="process-number">01</div>
                        <div className="process-content">
                            <h3>Initial Quotation</h3>
                            <p>We first send you a Quote with our offerings.</p>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="process-step">
                        <div className="process-number">02</div>
                        <div className="process-content">
                            <h3>Statement Analysis</h3>
                            <p>We analyze your bank statement to figure out exactly what you are paying.</p>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="process-step">
                        <div className="process-number">03</div>
                        <div className="process-content">
                            <h3>Our Proposal</h3>
                            <p>Based on your statement we create a formal proposal for you showing your potential saving with us.</p>
                        </div>
                    </div>
                </div>

                <div className="col-lg-3 col-md-6">
                    <div className="process-step">
                        <div className="process-number">04</div>
                        <div className="process-content">
                            <h3>Agreement & Setup</h3>
                            <p>Once you sign the agreement we get you rolling.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*CTA SECTION*/}
    <section className="cta-section">
        <div className="container-lg">
            <h2>Ready to Transform Your Business?</h2>
            <p>Get a free quote today and discover how our services can help you save money and improve efficiency.</p>
            <a href="/quote" className="btn btn-primary-cta">Get Your Free Quote</a>
        </div>
    </section>
    </>
  );
}
