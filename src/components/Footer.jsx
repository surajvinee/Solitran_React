import React from 'react';

const navLinks = [
  ['/', 'Home'],
  ['/about-us', 'About Us'],
  ['/services', 'Services'],
  ['/quote', 'Get Quote'],
  ['/contact-us', 'Contact'],
  ['/terms', 'Terms'],
];

export default function Footer() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container-lg">
        <div className="row g-4 mb-0">
          <div className="col-lg-4">
            <h6>Solitran</h6>
            <p className="u-inline-028">
              Empowering businesses globally with frictionless, secure, and modern payment ecosystems and
              telecommunication solutions.
            </p>
            <div className="footer-cta">
              <a className="primary" href="/quote">
                <i className="bi bi-lightning-charge-fill"></i> Get a Free Quote
              </a>
              <a href="/contact-us">
                <i className="bi bi-headset"></i> Talk to Sales
              </a>
            </div>
            <div className="footer-social" aria-label="Social media links">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h6>Navigation</h6>
            {navLinks.map(([href, label]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="col-6 col-lg-3">
            <h6>Location</h6>
            <div className="footer-contact">
              <a href="tel:+16469932442">
                <i className="bi bi-telephone"></i> 646-993-2442
              </a>
              <p>
                <i className="bi bi-printer"></i> 845-272-9009
              </p>
              <p>
                <i className="bi bi-geo-alt"></i> 347 5th Avenue #1402
                <br /> New York City, NY 10016
              </p>
            </div>
          </div>
          <div className="col-lg-3">
            <h6>Network Support</h6>
            <div className="support-card">
              <p>Vantiv Worldpay Merchant Support</p>
              <div className="ph">888-208-7231</div>
            </div>
            <div className="support-card">
              <p>Vantiv Worldpay IQ Online Access</p>
              <div className="ph">800-472-3164</div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-7">
              <p>Copyright © 2024 Solitran, Inc. All Rights Reserved.</p>
              <p>Solitran, Inc. is a registered ISO of Fifth Third Bank, N.A, Cincinnati, OH, USA.</p>
            </div>
            <div className="col-md-5 text-md-end mt-2 mt-md-0">
              <p>Solitran is a Payments Partner of Worldpay (NYSE:WP) processor.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
