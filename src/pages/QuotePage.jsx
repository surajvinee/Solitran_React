import React from 'react';

export default function QuotePage() {
  return (
    <>
{/*══ HERO ══*/}
    <section className="quote-hero">

        <div className="hero-orb orb-c"></div>
        <div className="container-lg position-relative">
            <div className="row align-items-start g-4">
                <div className="col-lg-7">
                    <div className="hero-badge"><i className="bi bi-tag-fill"></i>&nbsp;Free Quote</div>
                    <h1>Find Out How Much<br />You Can <em>Save Today</em></h1>
                    <p className="hero-sub mt-3">Let us analyze your current processing costs and show you exactly how much Solitran can save your business — no obligation, no pressure.</p>
                </div>

                <div className="col-lg-5">
                    <div className="process-strip quote-process-right">
                        <div className="process-step">
                            <div className="step-num">1</div>
                            <div>
                                <h6>Initial Quotation</h6>
                                <p>We send you our offerings</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-num">2</div>
                            <div>
                                <h6>Statement Analysis</h6>
                                <p>We analyze what you pay</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-num">3</div>
                            <div>
                                <h6>Our Proposal</h6>
                                <p>We show your savings</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <div className="step-num">4</div>
                            <div>
                                <h6>Agreement</h6>
                                <p>Sign &amp; get rolling</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/*══ MAIN ══*/}
    <section className="quote-main">
        <div className="container-lg">
            <div className="row g-5">

                {/*FORM*/}
                <div className="col-lg-6 fade-up">
                    <div className="section-tag">Request A Quote</div>
                    <h2 className="section-heading mb-2">Tell Us About Your <span>Business</span></h2>
                    <p className="u-inline-031">Complete the form below and our experts will prepare a personalized quote for you.</p>

                    <div className="form-card">

                        {/*Step Progress*/}
                        <div className="step-progress" id="stepProgress">
                            <div className="sp-item active" id="sp1">
                                <div className="sp-circle">1</div>
                                <div className="sp-label">Your Info</div>
                            </div>
                            <div className="sp-item" id="sp2">
                                <div className="sp-circle">2</div>
                                <div className="sp-label">Services</div>
                            </div>
                            <div className="sp-item" id="sp3">
                                <div className="sp-circle">3</div>
                                <div className="sp-label">Details</div>
                            </div>
                        </div>

                        {/*── STEP 1: Personal Info ──*/}
                        <div className="form-step active" id="step1">
                            <h5 className="u-inline-049">Your Contact Information</h5>
                            <div className="row g-3">
                                <div className="col-sm-6">
                                    <label className="form-label">Full Name <span>*</span></label>
                                    <input type="text" className="form-control" placeholder="John Smith" id="q_name" />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Email Address <span>*</span></label>
                                    <input type="email" className="form-control" placeholder="john@company.com" id="q_email" />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Phone Number</label>
                                    <input type="tel" className="form-control" placeholder="(646) 000-0000" id="q_phone" />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Business Name</label>
                                    <input type="text" className="form-control" placeholder="Your Company LLC" id="q_biz" />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Industry</label>
                                    <select className="form-select" id="q_industry">
                                        <option value="" disabled>Select Industry</option>
                                        <option>Retail</option>
                                        <option>E-Commerce</option>
                                        <option>Restaurant / Hospitality</option>
                                        <option>Healthcare</option>
                                        <option>Enterprise / Corporate</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Monthly Processing Volume</label>
                                    <select className="form-select" id="q_volume">
                                        <option value="" disabled>Select range</option>
                                        <option>Under $10,000</option>
                                        <option>$10,000 – $50,000</option>
                                        <option>$50,000 – $200,000</option>
                                        <option>$200,000 – $1M</option>
                                        <option>Over $1M</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-nav">
                                <button className="btn-next" onClick={() => window.nextStep?.(1)}>Continue <i
                                        className="bi bi-arrow-right ms-1"></i></button>
                            </div>
                        </div>

                        {/*── STEP 2: Services ──*/}
                        <div className="form-step" id="step2">
                            <h5 className="u-inline-050">Which Services Interest You?</h5>
                            <p className="u-inline-051">Select all that apply — we'll tailor your quote accordingly.</p>
                            <div className="service-grid">
                                <label className="svc-pick" onClick={(event) => window.toggleService?.(event.currentTarget)}>
                                    <input type="checkbox" value="payment" />
                                    <div className="svc-icon u-inline-032"><i className="bi bi-credit-card u-inline-019"></i>
                                    </div>
                                    <div>
                                        <h6>Payment Processing</h6>
                                        <p>Card, eCommerce & mobile wallets</p>
                                    </div>
                                    <div className="svc-check"></div>
                                </label>
                                <label className="svc-pick" onClick={(event) => window.toggleService?.(event.currentTarget)}>
                                    <input type="checkbox" value="pos" />
                                    <div className="svc-icon u-inline-034"><i className="bi bi-shop-window u-inline-023"></i>
                                    </div>
                                    <div>
                                        <h6>PoS Systems</h6>
                                        <p>Modern terminals & software</p>
                                    </div>
                                    <div className="svc-check"></div>
                                </label>
                                <label className="svc-pick" onClick={(event) => window.toggleService?.(event.currentTarget)}>
                                    <input type="checkbox" value="telecom" />
                                    <div className="svc-icon u-inline-033"><i className="bi bi-phone-vibrate u-inline-021"></i>
                                    </div>
                                    <div>
                                        <h6>Telecom Services</h6>
                                        <p>Windstream VoIP & cloud access</p>
                                    </div>
                                    <div className="svc-check"></div>
                                </label>
                                <label className="svc-pick" onClick={(event) => window.toggleService?.(event.currentTarget)}>
                                    <input type="checkbox" value="ecommerce" />
                                    <div className="svc-icon u-inline-041"><i className="bi bi-bag-check u-inline-025"></i>
                                    </div>
                                    <div>
                                        <h6>eCommerce Solutions</h6>
                                        <p>Digital wallets & online payments</p>
                                    </div>
                                    <div className="svc-check"></div>
                                </label>
                            </div>
                            <div className="form-nav">
                                <button className="btn-back" onClick={() => window.prevStep?.(2)}><i className="bi bi-arrow-left me-1"></i>
                                    Back</button>
                                <button className="btn-next" onClick={() => window.nextStep?.(2)}>Continue <i
                                        className="bi bi-arrow-right ms-1"></i></button>
                            </div>
                        </div>

                        {/*── STEP 3: Details ──*/}
                        <div className="form-step" id="step3">
                            <h5 className="u-inline-049">Additional Details</h5>
                            <div className="row g-3">
                                <div className="col-12">
                                    <label className="form-label">Current Payment Provider <span
                                            className="u-inline-052">(optional)</span></label>
                                    <input type="text" className="form-control" placeholder="e.g. Square, Stripe, PayPal..." id="q_provider" />
                                </div>
                                <div className="col-12">
                                    <label className="form-label">How Can We Help? <span>*</span></label>
                                    <textarea className="form-control" placeholder="Tell us about your business and what you're looking for. The more detail you provide, the more accurate your quote will be..." id="q_message"></textarea>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Preferred Contact Method</label>
                                    <select className="form-select" id="q_contact">
                                        <option value="" disabled>Select preference</option>
                                        <option>Email</option>
                                        <option>Phone Call</option>
                                        <option>Either</option>
                                    </select>
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label">Best Time To Reach You</label>
                                    <select className="form-select" id="q_time">
                                        <option value="" disabled>Select time</option>
                                        <option>Morning (9am – 12pm)</option>
                                        <option>Afternoon (12pm – 5pm)</option>
                                        <option>Evening (5pm – 7pm)</option>
                                        <option>Anytime</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-nav">
                                <button className="btn-back" onClick={() => window.prevStep?.(3)}><i className="bi bi-arrow-left me-1"></i>
                                    Back</button>
                                <button className="btn-next" onClick={() => window.submitForm?.()}><i className="bi bi-send-fill me-1"></i>
                                    Submit Request</button>
                            </div>
                        </div>

                        {/*── SUCCESS ──*/}
                        <div className="success-screen" id="successScreen">
                            <div className="success-icon"><i className="bi bi-check-lg"></i></div>
                            <h3>Request Submitted!</h3>
                            <p className="u-inline-053">Thank you! Our team will analyze your requirements and get back to you within <strong>1 business day</strong> with a personalized quote.</p>
                            <div className="u-inline-054">
                                <p className="u-inline-055">Questions? Call us directly at <strong className="u-inline-021">646-993-2442</strong></p>
                            </div>
                        </div>

                    </div>
                </div>

                {/*SIDEBAR*/}
                <div className="col-lg-6 fade-up delay-2">
                    {/*Why Solitran*/}
                    <div className="why-card">
                        <div className="section-tag">Why Choose Us</div>
                        <h3 className="section-heading mb-4 mt-1">Why Get a <span>Solitran Quote?</span></h3>

                        <div className="why-item">
                            <div className="why-dot u-inline-032"><i className="bi bi-piggy-bank u-inline-019"></i></div>
                            <div>
                                <h6>Guaranteed Cost Savings</h6>
                                <p>We analyze your current statement and show you exactly what you're overpaying — and how to fix it.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-dot u-inline-033"><i className="bi bi-lightning-charge u-inline-021"></i></div>
                            <div>
                                <h6>No Long-Term Lock-In</h6>
                                <p>Flexible, transparent agreements designed around your needs — not ours.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-dot u-inline-034"><i className="bi bi-award u-inline-023"></i></div>
                            <div>
                                <h6>Worldpay Backed</h6>
                                <p>As a Payments Partner of Worldpay — the nation's largest credit processor — you get enterprise-grade reliability.</p>
                            </div>
                        </div>
                        <div className="why-item">
                            <div className="why-dot u-inline-041"><i className="bi bi-headset u-inline-025"></i></div>
                            <div>
                                <h6>Dedicated Support</h6>
                                <p>Real people, real answers — 24/7 merchant support so you're never left waiting.</p>
                            </div>
                        </div>
                    </div>

                    {/*Our Process*/}
                    <div className="process-card">
                        <h5>Our Simple Process</h5>
                        <div className="pc-step">
                            <div className="pc-num">1</div>
                            <div>
                                <h6>Initial Quotation</h6>
                                <p>We first send you a quote with our offerings tailored to your business.</p>
                            </div>
                        </div>
                        <div className="pc-step">
                            <div className="pc-num">2</div>
                            <div>
                                <h6>Statement Analysis</h6>
                                <p>We analyze your bank statement to figure out exactly what you are paying today.</p>
                            </div>
                        </div>
                        <div className="pc-step">
                            <div className="pc-num">3</div>
                            <div>
                                <h6>Our Proposal</h6>
                                <p>Based on your statement we create a formal proposal showing your potential savings.
                                </p>
                            </div>
                        </div>
                        <div className="pc-step">
                            <div className="pc-num">4</div>
                            <div>
                                <h6>Agreement</h6>
                                <p>Once you sign the agreement we get you rolling — fast and hassle-free.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>
    </>
  );
}
