import React from 'react';

const links = [
  { href: '/', label: 'Home', match: ['/', '/index.html'] },
  { href: '/about-us', label: 'About Us', match: ['/about-us', '/about-us.html'] },
  { href: '/services', label: 'Services', match: ['/services', '/services.html'] },
  { href: '/contact-us', label: 'Contact Us', match: ['/contact-us', '/contact-us.html'] },
];

export default function Navbar({ activePath }) {
  return (
    <nav className="navbar navbar-expand-lg fixed-top">
      <div className="container-lg">
        <a className="navbar-brand" href="/">
          <img src="/assets/images/logo.png" title="Solitran" className="logo" alt="Solitran" />
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon u-inline-029"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1">
            {links.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className={`nav-link ${link.match.includes(activePath) ? 'active' : ''}`}
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ms-3">
            <a href="/quote" className={`btn btn-quote ${activePath.startsWith('/quote') ? 'active' : ''}`}>
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
