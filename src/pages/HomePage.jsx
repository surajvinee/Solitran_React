import React from 'react';

export default function HomePage() {
  return (
    <>
{/*══ HERO ══*/}
    <section className="hero">
        {/*FULLSCREEN BACKGROUND SLIDER*/}
        <div className="hero-bg-slider" id="heroBgSlider">
            {/*Slide 1: Payment Processing & eCommerce*/}
            <div className="hero-bg-slide">
                <img src="/assets/images/slide1.jpg" title="Payment Processing" />
            </div>
            {/*Slide 2: PoS Systems*/}
            <div className="hero-bg-slide">
                <img src="/assets/images/slide2.jpg" title="PoS Systems" />
            </div>
            {/*Slide 3: Telecom / Windstream*/}
            <div className="hero-bg-slide">
                <img src="/assets/images/slide3.jpg" title="Telecom Services" />
            </div>
            {/*Slide 4: eCommerce / Digital Wallet*/}
            <div className="hero-bg-slide">
                <img src="/assets/images/slide4.jpg" title="eCommerce" />
            </div>
        </div>
        {/*Progress bar*/}
        <div className="slider-progress" id="sliderProgress"></div>
        {/*Slide counter top-right*/}
        <div className="slide-counter"><span id="slideNum">1</span> / 4</div>
        {/*Arrows*/}
        <button className="slider-arrow arrow-prev" id="arrowPrev"><i className="bi bi-chevron-left"></i></button>
        <button className="slider-arrow arrow-next" id="arrowNext"><i className="bi bi-chevron-right"></i></button>
        {/*Dot nav bottom-center*/}
        <div className="slider-dots">
            <button className="s-dot active" data-idx="0"></button>
            <button className="s-dot" data-idx="1"></button>
            <button className="s-dot" data-idx="2"></button>
            <button className="s-dot" data-idx="3"></button>
        </div>
        {/*Slide info panel bottom-right*/}
        <div className="slide-panel" id="slidePanel">
            <div className="slide-tag" id="slideTag">Payment Processing</div>
            <h3 id="slideTitle">Payment Processing & eCommerce</h3>
            <p id="slideDesc">Solitran makes card processing easier so you can offer cardholders the products they want — from chip cards to mobile wallets and digital commerce.
            </p>
        </div>
        {/*FOREGROUND CONTENT*/}
        <div className="hero-content">
            <div className="container-lg">
                <div className="row">
                    <div className="col-lg-10 col-xl-8">
                        <div className="hero-badge"><i className="bi bi-lightning-charge-fill"></i>&nbsp;Payment &amp; Telecom Solutions
                        </div>
                        {/*Service Content Box (Dynamic)*/}
                        <div className="u-inline-037">
                            <div className="slide-tag u-inline-038" id="heroPanelTag">Payment Processing
                            </div>
                            <h1 id="heroPanelTitle" className="u-inline-039">Payment Processing & eCommerce</h1>
                            <p id="heroPanelDesc" className="u-inline-040">
                                Solitran makes card processing easier so you can offer cardholders the products they want — chip cards, mobile wallets, and full eCommerce solutions.
                            </p>
                        </div>
                        <div className="hero-cta-group">
                            <a href="/services" className="btn btn-quote btn-lg px-5">View Our Services</a>
                            <a href="/quote" className="btn-outline-light-custom btn-lg px-4">Get Free Quote</a>
                        </div>
                        <div className="hero-stats">
                            <div>
                                <div className="stat-val">25+</div>
                                <div className="stat-lbl">Years Experience</div>
                            </div>
                            <div className="hero-divider"></div>
                            <div>
                                <div className="stat-val">1M+</div>
                                <div className="stat-lbl">Customers Served</div>
                            </div>
                            <div className="hero-divider"></div>
                            <div>
                                <div className="stat-val">99.9%</div>
                                <div className="stat-lbl">Uptime Guaranteed</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*TRUST STRIP*/}
    <div className="trust-strip">
        <div className="container-lg">
            <div className="row g-3 justify-content-between align-items-center">
                <div className="col-auto">
                    <div className="trust-item"><i className="bi bi-shield-fill-check"></i> Registered ISO of Fifth Third Bank, N.A.
                    </div>
                </div>
                <div className="col-auto">
                    <div className="trust-item"><i className="bi bi-award-fill"></i> Payments Partner of Worldpay (NYSE:WP)
                    </div>
                </div>
                <div className="col-auto">
                    <div className="trust-item"><i className="bi bi-lock-fill"></i> Nation's Largest Credit Card Processor</div>
                </div>
                <div className="col-auto">
                    <div className="trust-item"><i className="bi bi-clock-fill"></i> Response Within 1 Business Day</div>
                </div>
            </div>
        </div>
    </div>
    {/*══ WHY SOLITRAN ══*/}
    <section className="pillars-section">
        <div className="container-lg">
            <div className="text-center mb-5 fade-up">
                <div className="section-tag">Why Solitran</div>
                <h2 className="section-heading">Trusted Partner For <span>Business Growth</span></h2>
            </div>
            <div className="row g-4">
                <div className="col-sm-6 col-lg-3 fade-up delay-1">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-032">
                            <i className="bi bi-credit-card u-inline-019"></i>
                        </div>
                        <h5>Card Processing</h5>
                        <p>Accept all payment types — from e-commerce to mobile wallets and chip card acceptance — with one unified, seamless solution.
                        </p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-2">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-033">
                            <i className="bi bi-phone-vibrate u-inline-021"></i>
                        </div>
                        <h5>Telecom Services</h5>
                        <p>Easy, efficient network management and cloud access from a single location or across multiple locations and platforms.
                        </p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-3">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-034">
                            <i className="bi bi-shop-window u-inline-023"></i>
                        </div>
                        <h5>PoS Systems</h5>
                        <p>State-of-the-art Point of Sale systems designed to help you focus on the growth of your business — modern, integrated, and powerful.
                        </p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-4">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-041">
                            <i className="bi bi-shield-check u-inline-025"></i>
                        </div>
                        <h5>Secure &amp; Reliable</h5>
                        <p>Bank-level security as a registered ISO of Fifth Third Bank — and as a Payments Partner of Worldpay, the nation's largest credit processor.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*══ SERVICES DETAIL ══*/}
    <section className="services-section py-5">
        <div className="container py-4">
            <div className="text-center mb-5">
                <div className="section-tag">OUR SERVICES</div>
                <h2 className="section-heading">Everything Your Business <span>Needs</span></h2>
                <p className="section-subtitle">
                    Solitran, Inc. is a registered ISO of Fifth Third Bank, N.A, Cincinnati, OH, USA Solitran is a Payments Partner of Worldpay (NYSE:WP) the nation’s largest credit card processor. Worldpay Secure Payment Processing.
                </p>
            </div>
            <div className="row g-4">
                {/*Merchant*/}
                <div className="col-lg-4 col-md-6">
                    <div className="service-card h-100">
                        <div className="service-img">
                            <img src="/assets/images/merchant.jpg" title="Merchant Services" />
                            <span className="service-tag cyan">Merchant</span>
                        </div>
                        <div className="service-content">
                            <div className="service-icon merchant">
                                <i className="bi bi-credit-card-2-front"></i>
                            </div>
                            <h4>Merchant Services</h4>
                            <p>
                                Solitran makes card processing easier, so you can offer cardholders the products they want and need.
                            </p>
                            <a href="/services" className="service-btn">
                                Read More
                                <i className="bi bi-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
                {/*Telecom*/}
                <div className="col-lg-4 col-md-6">
                    <div className="service-card h-100">
                        <div className="service-img">
                            <img src="/assets/images/telecom.jpg" title="Telecom Services" />
                            <span className="service-tag blue">Telecom</span>
                        </div>
                        <div className="service-content">
                            <div className="service-icon telecom">
                                <i className="bi bi-broadcast"></i>
                            </div>
                            <h4>Telecom Services</h4>
                            <p>
                                Enable faster, more reliable connections for every customer with Windstream. We are delivering an easy, efficient way to manage your network and access to the cloud from a single location or across multiple locations and platforms.
                            </p>
                            <a href="/services" className="service-btn">
                                Read More
                                <i className="bi bi-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
                {/*POS*/}
                <div className="col-lg-4 col-md-6 mx-md-auto">
                    <div className="service-card h-100">
                        <div className="service-img">
                            <img src="/assets/images/pos.jpg" title="POS Services" />
                            <span className="service-tag gold">PoS</span>
                        </div>
                        <div className="service-content">
                            <div className="service-icon pos">
                                <i className="bi bi-shop-window"></i>
                            </div>
                            <h4>PoS Systems</h4>
                            <p>
                                Solitran Offers state of art PoS (Point of Sale) Systems which help you focus on growth of your business.
                            </p>
                            <a href="/services" className="service-btn">
                                Read More
                                <i className="bi bi-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*══ ISO / TRUST ══*/}
    <section className="iso-section">
        <div className="container-lg position-relative">
            <div className="row align-items-center g-5">
                <div className="col-lg-6 fade-up">
                    <div className="section-tag u-inline-019">Institutional Trust</div>
                    <h2 className="u-inline-042">
                        Backed By The Best<br />In The Industry
                    </h2>
                    <p className="u-inline-043">Solitran, Inc. is a registered ISO of Fifth Third Bank, N.A, Cincinnati, OH, USA. As a Payments Partner of Worldpay — the nation's largest credit card processor — your transactions are always in the most trusted hands.
                    </p>
                    <div className="u-inline-044">
                        <p className="u-inline-045">
                            Payments Partner
                        </p>
                        <p className="u-inline-046">Worldpay (NYSE: WP)</p>
                    </div>
                </div>
                <div className="col-lg-6 fade-up delay-2">
                    <div className="row g-3">
                        <div className="col-12">
                            <div className="iso-badge">
                                <h6>Vantiv Worldpay Merchant Support</h6>
                                <p className="ph">888-208-7231</p>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="iso-badge">
                                <h6>Vantiv Worldpay IQ Online Access</h6>
                                <p className="ph">800-472-3164</p>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="iso-badge">
                                <h6>Solitran Direct Line</h6>
                                <p className="ph">646-993-2442</p>
                                <p>Fax: 845-272-9009</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/*══ CTA ══*/}
    <section className="cta-section">
        <div className="container-lg">
            <div className="cta-box fade-up">
                <div className="row align-items-center g-4">
                    <div className="col-lg-7">
                        <div className="section-tag u-inline-019">Special Offer</div>
                        <h2 className="mt-2 mb-3">Let us help you figure out<br />how much you can <em>save</em></h2>
                        <p>Get a free, no-obligation quote from our payment processing experts and discover exactly how Solitran can reduce your costs and grow your business today.
                        </p>
                    </div>
                    <div className="col-lg-5 text-lg-end">
                        <a href="/quote" className="btn btn-quote btn-lg px-5 py-3 u-inline-047">Get a Free Quote</a>
                        <br />
                        <a href="/services" className="btn-outline-light-custom u-inline-048">View Our Services</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
}
