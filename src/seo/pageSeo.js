export const defaultSeo = {
  title: 'Solitran | Payment Processing, Telecom & POS Solutions',
  description:
    'Solitran provides secure payment processing, telecom services, POS systems, and business cost-saving solutions across the USA.',
  keywords:
    'Solitran, payment processing, telecom services, POS systems, merchant services, credit card processing, business payments, New York',
  canonical: 'https://solitran.com/',
};

const ogImage = 'https://solitran.com/assets/images/og-image.jpg';

export const pageSeo = {
  '/': defaultSeo,
  '/index.html': defaultSeo,
  '/about-us': {
    title: 'About Us | Solitran Inc',
    description:
      'Learn about Solitran Inc, our leadership, mission, and experience delivering trusted payment and telecom solutions.',
    keywords:
      'about Solitran, Solitran team, payment company, telecom partner, merchant solutions',
    canonical: 'https://solitran.com/about-us.html',
  },
  '/about-us.html': {
    title: 'About Us | Solitran Inc',
    description:
      'Learn about Solitran Inc, our leadership, mission, and experience delivering trusted payment and telecom solutions.',
    keywords:
      'about Solitran, Solitran team, payment company, telecom partner, merchant solutions',
    canonical: 'https://solitran.com/about-us.html',
  },
  '/services': {
    title: 'Services | Payment, Telecom & POS Solutions - Solitran',
    description:
      'Explore Solitran services including payment processing, telecom solutions, POS systems, and eCommerce support.',
    keywords:
      'payment services, telecom services, POS solutions, eCommerce payments, merchant processing',
    canonical: 'https://solitran.com/services.html',
  },
  '/services.html': {
    title: 'Services | Payment, Telecom & POS Solutions - Solitran',
    description:
      'Explore Solitran services including payment processing, telecom solutions, POS systems, and eCommerce support.',
    keywords:
      'payment services, telecom services, POS solutions, eCommerce payments, merchant processing',
    canonical: 'https://solitran.com/services.html',
  },
  '/contact-us': {
    title: 'Contact Us | Solitran Inc',
    description:
      'Get in touch with Solitran for payment processing, telecom, and POS support services.',
    keywords:
      'contact Solitran, merchant support, payment support, telecom support, POS support',
    canonical: 'https://solitran.com/contact-us.html',
  },
  '/contact-us.html': {
    title: 'Contact Us | Solitran Inc',
    description:
      'Get in touch with Solitran for payment processing, telecom, and POS support services.',
    keywords:
      'contact Solitran, merchant support, payment support, telecom support, POS support',
    canonical: 'https://solitran.com/contact-us.html',
  },
  '/quote': {
    title: 'Get a Free Quote | Solitran Inc',
    description:
      'Request a free Solitran quote and discover how much your business can save on payment and telecom services.',
    keywords: 'free quote, payment quote, telecom quote, merchant savings, Solitran quote',
    canonical: 'https://solitran.com/quote.html',
  },
  '/quote.html': {
    title: 'Get a Free Quote | Solitran Inc',
    description:
      'Request a free Solitran quote and discover how much your business can save on payment and telecom services.',
    keywords: 'free quote, payment quote, telecom quote, merchant savings, Solitran quote',
    canonical: 'https://solitran.com/quote.html',
  },
  '/terms': {
    title: 'Terms of Service | Solitran Inc',
    description:
      "Read Solitran's terms of service, policies, billing terms, and customer responsibilities.",
    keywords: 'terms of service, Solitran terms, privacy policy, legal terms',
    canonical: 'https://solitran.com/terms.html',
  },
  '/terms.html': {
    title: 'Terms of Service | Solitran Inc',
    description:
      "Read Solitran's terms of service, policies, billing terms, and customer responsibilities.",
    keywords: 'terms of service, Solitran terms, privacy policy, legal terms',
    canonical: 'https://solitran.com/terms.html',
  },
};

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applySeo(path) {
  const seo = pageSeo[path] || defaultSeo;

  document.title = seo.title;
  setCanonical(seo.canonical);

  setMeta('meta[name="description"]', { name: 'description', content: seo.description });
  setMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords });
  setMeta('meta[name="author"]', { name: 'author', content: 'Solitran Inc' });
  setMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' });

  setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
  setMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: 'Solitran Inc',
  });
  setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_US' });
  setMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
  setMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: seo.description,
  });
  setMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonical });
  setMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage });

  setMeta('meta[name="twitter:card"]', {
    name: 'twitter:card',
    content: 'summary_large_image',
  });
  setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
  setMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: seo.description,
  });
  setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage });
}
