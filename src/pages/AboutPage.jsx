import React from 'react';

export default function AboutPage() {
  return (
    <>
{/*HERO*/}
    <section className="about-hero">

        <div className="container-lg position-relative">
            <div className="row align-items-center g-5">
                <div className="col-lg-7">
                    <div className="hero-badge"><i className="bi bi-building"></i> Solitran Inc.</div>
                    <h1>Our Team Is Ready To Help You <em>Achieve Your Dreams</em></h1>
                    <p className="hero-sub mt-4">Guaranteeing sufficient cost savings and high-quality service for businesses of every size — from simple setups to enterprise-grade payment architectures.</p>
                    <div className="hero-stats">
                        <div>
                            <div className="stat-val">25+</div>
                            <div className="stat-lbl">Years of Experience</div>
                        </div>
                        <div className="hero-divider"></div>
                        <div>
                            <div className="stat-val">1M+</div>
                            <div className="stat-lbl">Customers Served</div>
                        </div>
                        <div className="hero-divider"></div>
                        <div>
                            <div className="stat-val">20yr</div>
                            <div className="stat-lbl">Leadership Expertise</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5 text-center">
                    <div className="u-inline-002">
                        <div className="u-inline-003">
                            <i className="bi bi-shield-check u-inline-004"></i>
                            <p className="u-inline-005">Bank-Level Security
                            </p>
                        </div>
                        <div className="u-inline-006">
                            <i className="bi bi-lightning-charge u-inline-007"></i>
                            <p className="u-inline-005">Lightning Fast
                            </p>
                        </div>
                        <div className="u-inline-008">
                            <i className="bi bi-globe u-inline-009"></i>
                            <p className="u-inline-005">All Payment Types
                            </p>
                        </div>
                        <div className="u-inline-010">
                            <i className="bi bi-headset u-inline-011"></i>
                            <p className="u-inline-005">24/7 Support</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*ABOUT STORY*/}
    <section className="story-section">
        <div className="container-lg">
            <div className="row g-5 align-items-start">
                <div className="col-lg-6 fade-up">
                    <div className="section-tag">Our Story</div>
                    <h2 className="section-heading mb-4">About <span>Solitran Inc.</span></h2>
                    <div className="story-card">
                        <p className="fw-bold">Put the power of payments to work for your business today.</p>
                        <p className="story-text">Our customers want to expand their business opportunities. We help them get there. From e-commerce to mobile wallets and chip card acceptance, Solitran helps businesses, small and large, accept all payment types – and reap the
                            benefits at the end of the day. Whether they need a simple or sophisticated payment solution, we’ve got them covered.
                        </p>
                        <p className="story-text mt-4">For 25 years, we’ve helped more than one million customers around the world grow their business through payments. Our flexible, secure and innovative payment solutions help businesses attract and keep customers, develop partner
                            relationships, process payments and simplify operations.</p>
                    </div>
                </div>
                <div className="col-lg-6 fade-up delay-2">
                    <div className="section-tag">Core Values</div>
                    <h2 className="section-heading mb-4">What We <span>Stand For</span></h2>
                    <div className="values-grid">
                        <div className="value-item">
                            <div className="value-dot"></div><span>Communication — Transparent, clear, and consistent</span>
                        </div>
                        <div className="value-item">
                            <div className="value-dot"></div><span>Accountability — Owning every outcome for our
                                clients</span>
                        </div>
                        <div className="value-item">
                            <div className="value-dot"></div><span>Professionalism — Delivered with expertise and
                                care</span>
                        </div>
                        <div className="value-item">
                            <div className="value-dot"></div><span>Team Management — Unified toward your success</span>
                        </div>
                    </div>
                    <div className="u-inline-012">
                        <p className="u-inline-013"><strong className="u-inline-014">Put the power of payments to work for your
                                business
                                today.</strong> From out-of-the-box setups to deeply customized API architectures, we've got a solution for every ambition.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*CEO SECTION*/}
    <section className="ceo-section">
        <div className="container-lg position-relative">
            <div className="row g-5 align-items-center">
                <div className="col-lg-4 text-center fade-up">
                    <div className="ceo-portrait-wrap">
                        <img src="/assets/images/russell-wilmarth.jpg" alt="Russell G. Wilmarth" />
                        <div className="ceo-fallback u-inline-015">
                            RW</div>
                        <div className="ceo-tag">CEO & President</div>
                    </div>
                </div>
                <div className="col-lg-8 ps-lg-5 fade-up delay-2">
                    <div className="section-tag u-inline-016">Our Leadership</div>
                    <h2 className="ceo-name mt-1 mb-1">Russell G. Wilmarth</h2>
                    <p className="ceo-title mb-4">Chief Executive Officer & President</p>
                    <p className="ceo-bio">Russell G. Wilmarth brings 20 years of executive leadership experience to Solitran, Inc. Prior to launching Solitran, Inc., Russell was Chief Executive Officer of Digizip.com, Inc a regional competitive local exchange carrier (CLEC)
                        operating in MA, NJ, NY and PA. He helped Digizip evolve from a DSL only provider into one of the largest CLECs in the northeast. Digizip.com, Inc was successfully sold in December 2012. He has spoken frequently on the topic of
                        businesses reducing their costs on credit card processing.</p>
                    <div className="ceo-highlight">
                        <p><strong>Key Achievement:</strong> Led Digizip from a single-product DSL provider to one of the northeast's largest CLECs before a successful exit in December 2012. Brings that same growth-focused mindset to Solitran's payment and
                            telecom clients daily.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*TEAM*/}
    <section className="team-section">
        <div className="container-lg">
            <div className="text-center mb-5 fade-up">
                <div className="section-tag">Meet The Team</div>
                <h2 className="section-heading">The People Behind <span>Solitran</span></h2>
            </div>
            <div className="row g-4 justify-content-center">
                <div className="col-md-5 col-lg-4 fade-up delay-1">
                    <div className="team-card">
                        <div className="team-avatar">RW</div>
                        <h4>Russell Wilmarth</h4>
                        <p className="team-role">CEO / President</p>
                        <p className="team-bio">Russell G. Wilmarth brings 20 years of executive leadership experience to Solitran, Inc.Prior to launching Solitran, Inc., Russell was Chief Executive Officer of Digizip.com, Inc a regional competitive local exchange carrier (CLEC)
                            operating in MA, NJ, NY and PA.</p>
                    </div>
                </div>
                <div className="col-md-5 col-lg-4 fade-up delay-2">
                    <div className="team-card">
                        <div className="team-avatar u-inline-017">KS</div>
                        <h4>Kevin Singh</h4>
                        <p className="team-role">Head of Marketing</p>
                        <p className="team-bio">Kevin brings over 8 Years of rich experience dealing with Marketing and Sales. Kevin has worked with brands like Direct TV, Dish Network and many more. He has been with Solitran Inc for over 7 Years now.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*PILLARS*/}
    <section className="pillars-section">
        <div className="container-lg">
            <div className="text-center mb-5 fade-up">
                <div className="section-tag">Why Solitran</div>
                <h2 className="section-heading">Built For Business <span>Growth</span></h2>
            </div>
            <div className="row g-4">
                <div className="col-sm-6 col-lg-3 fade-up delay-1">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-018"><i className="bi bi-credit-card u-inline-019"></i></div>
                        <h5>Omnichannel Payments</h5>
                        <p>Accept all leading payment types — from chip cards to the latest mobile wallets — in one unified solution.</p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-2">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-020"><i className="bi bi-lock u-inline-021"></i></div>
                        <h5>Bank-Level Security</h5>
                        <p>Every transaction secured with enterprise-grade encryption and fraud protection you can rely on.
                        </p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-3">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-022"><i className="bi bi-code-slash u-inline-023"></i></div>
                        <h5>Elegant Integrations</h5>
                        <p>From simple out-of-the-box setups to deeply customized API architectures for your specific workflow.
                        </p>
                    </div>
                </div>
                <div className="col-sm-6 col-lg-3 fade-up delay-3">
                    <div className="pillar-card">
                        <div className="pillar-icon u-inline-024"><i className="bi bi-headset u-inline-025"></i></div>
                        <h5>24/7 Support</h5>
                        <p>Dedicated merchant support around the clock. We're here when you need us most — every day, every hour.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
}
